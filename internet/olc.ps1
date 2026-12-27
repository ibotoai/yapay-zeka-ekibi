# Internet Ajani, Windows olcumu. Hicbir ayari degistirmez, yonetici izni istemez.
# powershell.exe -NoProfile -ExecutionPolicy Bypass -File olc.ps1 [-Mod hepsi|baglanti|hiz|uygulama|cihaz|nobet] [-Dakika 10]
param([ValidateSet('hepsi','baglanti','hiz','uygulama','cihaz','nobet')][string]$Mod = 'hepsi', [int]$Dakika = 10)
$ErrorActionPreference = 'SilentlyContinue'
$ProgressPreference = 'SilentlyContinue'
[Console]::OutputEncoding = New-Object System.Text.UTF8Encoding $false
$sonuc = [ordered]@{ zaman = (Get-Date).ToString('yyyy-MM-dd HH:mm') }

try { [void](Get-NetRoute -ErrorAction Stop | Select-Object -First 1) } catch {
    '{"hata":"KORUMALI ALAN: bu komut kisitli ortamda calisti, Windows ag bilgisini vermedi. Internet kesik demek DEGIL. Ayni komutu kullanicidan izin isteyerek korumali alanin disinda yeniden calistir."}'; exit 2
}
$rota = Get-NetRoute -DestinationPrefix '0.0.0.0/0' | Sort-Object { $_.RouteMetric + (Get-NetIPInterface -InterfaceIndex $_.InterfaceIndex -AddressFamily IPv4).InterfaceMetric } | Select-Object -First 1
if (-not $rota) { '{"hata":"Internet baglantisi yok"}'; exit 1 }
$kart = Get-NetAdapter -InterfaceIndex $rota.InterfaceIndex
$modem = $rota.NextHop
$ben = (Get-NetIPAddress -InterfaceIndex $rota.InterfaceIndex -AddressFamily IPv4 | Select-Object -First 1)
[void][Windows.Networking.Connectivity.NetworkInformation, Windows.Networking.Connectivity, ContentType = WindowsRuntime]
$profil = [Windows.Networking.Connectivity.NetworkInformation]::GetInternetConnectionProfile()
$kotali = $false
if ($profil) { $kotali = "$($profil.GetConnectionCost().NetworkCostType)" -notin 'Unrestricted', 'Unknown' }

function Ozet($v, $giden) {
    if (-not $v.Count) { return [ordered]@{ cevap_yok = $true; giden = $giden } }
    $s = @($v | Sort-Object)
    [ordered]@{ ortanca_ms = $s[[int][math]::Floor(($s.Count - 1) / 2)]; en_yuksek_ms = $s[-1]; kayip = $giden - $s.Count; giden = $giden }
}

# Ping atarken karttan gecen veriyi sayar: hiz ve cevap suresi ayni anda
function Olc([double]$sn, [string]$yon) {
    $nic = [Net.NetworkInformation.NetworkInterface]::GetAllNetworkInterfaces() | Where-Object { $_.Id -eq $kart.InterfaceGuid } | Select-Object -First 1
    $isler = @{ internet = @(); modem = @() }
    $kr = [Diagnostics.Stopwatch]::StartNew(); $enIyi = 0.0; $once = $null; $toplam = @()
    while ($kr.Elapsed.TotalSeconds -lt $sn) {
        $isler.internet += (New-Object Net.NetworkInformation.Ping).SendPingAsync('1.1.1.1', 2000)
        $isler.modem += (New-Object Net.NetworkInformation.Ping).SendPingAsync($modem, 2000)
        if ($yon) {
            $st = $nic.GetIPStatistics(); $b = if ($yon -eq 'indirme') { $st.BytesReceived } else { $st.BytesSent }
            $t = $kr.Elapsed.TotalSeconds
            if ($once -and $t -gt 2) { $toplam += ($b - $once[0]) * 8 / 1e6 / ($t - $once[1]) }
            $once = @($b, $t)
        }
        Start-Sleep -Milliseconds 250
    }
    Start-Sleep -Milliseconds 2100
    $r = [ordered]@{}
    if ($yon) { $r.mbps = if ($toplam.Count) { [math]::Round(@($toplam | Sort-Object)[[int][math]::Floor($toplam.Count / 2)], 0) } else { 0 } }
    foreach ($h in 'internet', 'modem') {
        $v = @($isler[$h] | Where-Object { $_.Status -eq 'RanToCompletion' -and $_.Result.Status -eq 'Success' } | ForEach-Object { [int]$_.Result.RoundtripTime })
        $r[$h] = Ozet $v $isler[$h].Count
    }
    $r
}

if ($Mod -eq 'nobet') {
    # Hatti yormadan izler: saniyede bir kucuk soru, kotu anlari saatiyle yazar
    $nic = [Net.NetworkInformation.NetworkInterface]::GetAllNetworkInterfaces() | Where-Object { $_.Id -eq $kart.InterfaceGuid } | Select-Object -First 1
    $kr = [Diagnostics.Stopwatch]::StartNew(); $kotu = @(); $tum = @{ modem = @(); internet = @() }; $sayi = 0; $evde = 0; $hatta = 0
    $o = $nic.GetIPStatistics(); $oi = $o.BytesReceived; $oy = $o.BytesSent; $ot = 0.0
    while ($kr.Elapsed.TotalMinutes -lt $Dakika) {
        $m = (New-Object Net.NetworkInformation.Ping).SendPingAsync($modem, 900); $i = (New-Object Net.NetworkInformation.Ping).SendPingAsync('1.1.1.1', 900)
        Start-Sleep -Milliseconds 1000; $sayi++
        $mm = if ($m.Status -eq 'RanToCompletion' -and $m.Result.Status -eq 'Success') { [int]$m.Result.RoundtripTime } else { $null }
        $im = if ($i.Status -eq 'RanToCompletion' -and $i.Result.Status -eq 'Success') { [int]$i.Result.RoundtripTime } else { $null }
        if ($null -ne $mm) { $tum.modem += $mm }; if ($null -ne $im) { $tum.internet += $im }
        $s = $nic.GetIPStatistics(); $t = $kr.Elapsed.TotalSeconds
        $in = [math]::Round(($s.BytesReceived - $oi) * 8 / 1e6 / ($t - $ot), 1); $yu = [math]::Round(($s.BytesSent - $oy) * 8 / 1e6 / ($t - $ot), 1)
        $oi = $s.BytesReceived; $oy = $s.BytesSent; $ot = $t
        $evKotu = $null -eq $mm -or $mm -gt 80
        if ($evKotu -or $null -eq $im -or $im -gt 150) {
            if ($evKotu) { $evde++ } else { $hatta++ }
            if ($kotu.Count -lt 60) { $kotu += [ordered]@{ saat = (Get-Date).ToString('HH:mm:ss'); yer = $(if ($evKotu) { 'ev ici' } else { 'hat' }); modem_ms = $mm; internet_ms = $im; o_an_indirme_mbps = $in; o_an_yukleme_mbps = $yu } }
        }
    }
    $sonuc.nobet = [ordered]@{ dakika = $Dakika; modem = (Ozet $tum.modem $sayi); internet = (Ozet $tum.internet $sayi); kotu_saniye_ev_ici = $evde; kotu_saniye_hat = $hatta; kotu_anlar = $kotu; not = 'null, o saniyede cevap gelmedi demek. Trafik yalniz bu bilgisayarin trafigidir.' }
}

if ($Mod -in 'hepsi', 'baglanti', 'hiz') {
    $wifi = "$($kart.PhysicalMediaType)" -match '802.11|Wireless'
    $b = [ordered]@{ tur = $(if ($wifi) { 'Wi-Fi' } else { 'Kablo ya da baska' }); kart = $kart.InterfaceDescription; wifi_kapisi_indirme_mbps = [math]::Round($kart.ReceiveLinkSpeed / 1e6); wifi_kapisi_yukleme_mbps = [math]::Round($kart.TransmitLinkSpeed / 1e6); kotali_baglanti = $kotali }
    if ($wifi) {
        $b.sinyal_5_uzerinden = $profil.GetSignalBars()
        $n = (netsh wlan show interfaces) -join "`n"
        if ($LASTEXITCODE -eq 0 -and $n -match 'BSSID') { $b.wifi_ayrinti = @($n -split "`n" | Where-Object { $_ -match ':' -and $_ -notmatch 'SSID|GUID|MAC|Physical|Fiziksel' } | ForEach-Object { $_.Trim() -replace '\s+', ' ' }) }
        else { $b.wifi_ayrinti = 'Windows konum izni kapali oldugu icin bant ve kanal okunamadi' }
    }
    $b.vpn = @(Get-NetAdapter | Where-Object { $_.Status -eq 'Up' -and $_.InterfaceDescription -match 'VPN|WireGuard|TAP-|Wintun|Tunnel|WARP' } | ForEach-Object Name)
    $b.dns = @((Get-DnsClientServerAddress -InterfaceIndex $rota.InterfaceIndex -AddressFamily IPv4).ServerAddresses)
    $sure = foreach ($ad in 'www.trtworld.com', 'www.wikipedia.org', 'www.hepsiburada.com') { (Measure-Command { Resolve-DnsName $ad -Type A -DnsOnly -NoHostsFile }).TotalMilliseconds }
    $b.dns_ms = [math]::Round(($sure | Measure-Object -Average).Average)
    $sonuc.baglanti = $b
}

if ($Mod -in 'hepsi', 'hiz') {
    $h = [ordered]@{ bosken = (Olc 5 '') }
    if ($kotali) { $h.not = 'Baglanti kotali gorunuyor, veri harcamamak icin hiz testi yapilmadi' }
    else {
        $adres = 'https://speed.cloudflare.com'
        $kapat = { param($p) $p | Where-Object { -not $_.HasExited } | ForEach-Object { $_.Kill() } }
        # iki ayri sunucu: biri siniri doldurursa oteki olcer
        $p = 1..12 | ForEach-Object { $k = if ($_ % 2) { "$adres/__down?bytes=50000000" } else { 'https://proof.ovh.net/files/1Gb.dat' }; Start-Process curl.exe -ArgumentList "-s -m 9 -o NUL $k" -WindowStyle Hidden -PassThru }
        $h.indirirken = Olc 7.5 'indirme'; & $kapat $p
        $dosya = Join-Path $env:TEMP 'internet-ajani-yukleme.bin'
        $veri = New-Object byte[] 40000000; (New-Object Random).NextBytes($veri); [IO.File]::WriteAllBytes($dosya, $veri)
        $p = 1..6 | ForEach-Object { Start-Process curl.exe -ArgumentList "-s -m 9 -o NUL --data-binary `"@$dosya`" $adres/__up" -WindowStyle Hidden -PassThru }
        $h.yuklerken = Olc 7.5 'yukleme'; & $kapat $p
        Start-Sleep -Milliseconds 300; [IO.File]::Delete($dosya)
        if ($h.indirirken.mbps -lt 1) { $h.not = 'Test sunucusu cevap vermedi, hiz sayisi gecersiz. Kullaniciya fast.com actir.' }
    }
    $sonuc.hiz = $h
}

if ($Mod -in 'hepsi', 'uygulama') {
    # Windows'un kendi kaydi: hangi uygulama ne kadar internet kullandi (bu baglantida)
    [void][Windows.Networking.Connectivity.NetworkUsageStates, Windows.Networking.Connectivity, ContentType = WindowsRuntime]
    [void][Windows.Networking.Connectivity.AttributedNetworkUsage, Windows.Networking.Connectivity, ContentType = WindowsRuntime]
    Add-Type -AssemblyName System.Runtime.WindowsRuntime
    $asTask = [System.WindowsRuntimeSystemExtensions].GetMethods() | Where-Object { $_.Name -eq 'AsTask' -and $_.GetParameters().Count -eq 1 -and $_.GetParameters()[0].ParameterType.Name -eq 'IAsyncOperation`1' } | Select-Object -First 1
    $durum = New-Object Windows.Networking.Connectivity.NetworkUsageStates
    $tur = [System.Collections.Generic.IReadOnlyList[Windows.Networking.Connectivity.AttributedNetworkUsage]]
    $u = [ordered]@{}
    foreach ($d in @(@('son_1_saat', 1), @('son_24_saat', 24), @('son_7_gun', 168))) {
        $gorev = $asTask.MakeGenericMethod($tur).Invoke($null, @($profil.GetAttributedNetworkUsageAsync([DateTimeOffset]::Now.AddHours(-$d[1]), [DateTimeOffset]::Now, $durum)))
        [void]$gorev.Wait(20000)
        $grup = @{}
        foreach ($x in $gorev.Result) {
            $ad = if ($x.AttributionName) { $x.AttributionName } else { ($x.AttributionId -split '\\')[-1] }
            $ad = ($ad -replace '_[0-9a-z]{13}$', '').Trim(); if (-not $ad) { $ad = 'adi okunamayan' }
            if (-not $grup[$ad]) { $grup[$ad] = [ordered]@{ uygulama = $ad; indirme_mb = 0.0; yukleme_mb = 0.0 } }
            $grup[$ad].indirme_mb += $x.BytesReceived / 1MB; $grup[$ad].yukleme_mb += $x.BytesSent / 1MB
        }
        $hepsi = @($grup.Values | Where-Object { $_.indirme_mb + $_.yukleme_mb -ge 0.05 } | Sort-Object { - ($_.indirme_mb + $_.yukleme_mb) })
        $u[$d[0]] = [ordered]@{ uygulama_sayisi = $hepsi.Count; en_cok = @($hepsi | Select-Object -First 12 | ForEach-Object { [ordered]@{ uygulama = $_.uygulama; indirme_mb = [math]::Round($_.indirme_mb, 1); yukleme_mb = [math]::Round($_.yukleme_mb, 1) } }) }
    }
    $acik = @(Get-NetTCPConnection -State Established | Where-Object { $_.RemoteAddress -notmatch '^(127\.|::1|10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.|fe80)' } | ForEach-Object { (Get-Process -Id $_.OwningProcess).Name } | Where-Object { $_ } | Sort-Object -Unique)
    $windows = 'svchost', 'lsass', 'MsMpEng', 'NisSrv', 'System', 'services', 'wermgr', 'SearchHost', 'explorer', 'backgroundTaskHost', 'RuntimeBroker', 'smartscreen', 'SystemSettings', 'MoUsoCoreWorker', 'StartMenuExperienceHost'
    $u.su_an_internete_bagli = [ordered]@{ uygulama_sayisi = @($acik | Where-Object { $_ -notin $windows }).Count; uygulamalar = @($acik | Where-Object { $_ -notin $windows }); windows_parcalari = @($acik | Where-Object { $_ -in $windows }) }
    $sonuc.uygulamalar = $u
}

if ($Mod -in 'hepsi', 'cihaz') {
    $kok = $modem -replace '\.\d+$', ''
    $isler = 1..254 | ForEach-Object { (New-Object Net.NetworkInformation.Ping).SendPingAsync("$kok.$_", 900) }
    # Televizyon, modem, hoparlor gibi cihazlar kendi adini soyler (SSDP)
    $adlar = @{}
    $udp = New-Object Net.Sockets.UdpClient (New-Object Net.IPEndPoint ([Net.IPAddress]::Parse($ben.IPAddress), 0)); $udp.Client.ReceiveTimeout = 700
    $m = [Text.Encoding]::ASCII.GetBytes("M-SEARCH * HTTP/1.1`r`nHOST: 239.255.255.250:1900`r`nMAN: `"ssdp:discover`"`r`nMX: 2`r`nST: ssdp:all`r`n`r`n")
    1..2 | ForEach-Object { [void]$udp.Send($m, $m.Length, '239.255.255.250', 1900) }
    $yer = @{}; $kr = [Diagnostics.Stopwatch]::StartNew()
    while ($kr.Elapsed.TotalSeconds -lt 4) {
        $uc = New-Object Net.IPEndPoint ([Net.IPAddress]::Any, 0)
        try { $c = [Text.Encoding]::ASCII.GetString($udp.Receive([ref]$uc)); if ($c -match '(?im)^LOCATION:\s*(http://(\S+?):\S+)' -and $Matches[2] -eq "$($uc.Address)") { $yer["$($uc.Address)"] = $Matches[1] } } catch { }
    }
    $udp.Close()
    foreach ($ip in @($yer.Keys)) {
        $x = [Text.Encoding]::UTF8.GetString((Invoke-WebRequest $yer[$ip] -UseBasicParsing -TimeoutSec 2).RawContentStream.ToArray())
        $adlar[$ip] = (@('friendlyName', 'manufacturer', 'modelName') | ForEach-Object { if ($x -match "<$_>([^<]+)<") { [Net.WebUtility]::HtmlDecode($Matches[1].Trim()) } } | Select-Object -Unique) -join ', '
    }
    $sayac = 0
    $liste = Get-NetNeighbor -InterfaceIndex $rota.InterfaceIndex -AddressFamily IPv4 | Where-Object { $_.IPAddress -like "$kok.*" -and $_.IPAddress -notlike '*.255' -and $_.State -in 'Reachable', 'Stale', 'Delay', 'Probe', 'Permanent' -and $_.LinkLayerAddress -match '[1-9A-F]' } | Sort-Object { [int]($_.IPAddress -split '\.')[-1] }
    $cihaz = foreach ($c in $liste) {
        $gizli = $c.LinkLayerAddress[1] -in '2', '6', 'A', 'E'
        $uretici = $null
        # yalniz adresin uretici kismi (ilk 6 hane) sorulur, cihazin kendisi degil
        if (-not $gizli -and $sayac -lt 12) { $sayac++; $uretici = curl.exe -s -m 4 "https://api.macvendors.com/$($c.LinkLayerAddress.Substring(0,8))"; if ("$uretici" -match 'errors') { $uretici = $null }; Start-Sleep -Milliseconds 1100 }
        $dns = (Resolve-DnsName $c.IPAddress -QuickTimeout | Select-Object -First 1).NameHost
        [ordered]@{ adres = $c.IPAddress; modem = ($c.IPAddress -eq $modem); ad = @($adlar[$c.IPAddress], $dns | Where-Object { $_ -and $_ -ne $c.IPAddress }) -join ' / '; uretici = $uretici; gizli_adresli = $gizli }
    }
    $sonuc.cihazlar = [ordered]@{ modem_haric_bu_bilgisayar_dahil = @($cihaz | Where-Object { -not $_.modem }).Count + 1; liste = @($cihaz); not = 'Uyuyan telefon gorunmeyebilir. gizli_adresli genelde telefon, tablet ya da yeni bilgisayardir, yabanci demek degildir.' }
}
$sonuc | ConvertTo-Json -Depth 8
