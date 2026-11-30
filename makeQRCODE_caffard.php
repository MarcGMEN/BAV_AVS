<html>
<head>
    <link rel="stylesheet" href="https://maxcdn.bootstrapcdn.com/bootstrap/3.3.7/css/bootstrap.min.css" integrity="sha384-BVYiiSIFeK1dGmJRAkycuHAHRg32OmUcww7on3RYdg4Va+PmSTsz/K68vbdEjh4u" crossorigin="anonymous">
    <LINK HREF='style.css' REL='stylesheet' TYPE='text/css'>
</head>
<body>
<?php
require_once 'config.ini';
include('vendor/phpqrcode/qrlib.php');

echo "<div class='row' >";
echo "<div class='col-xs-1 col-sm-2 col-md-3' >";
QRcode::png('https://bourseaux1000velos.avs44.com/Actions/rest.php?a=P','./out/QRCODE_CAFFARD.png',QR_ECLEVEL_L, 3);
echo "<img src='./out/QRCODE_CAFFARD.png' width=300px/>";
echo "<h3>QRCODE accès BAV caffard</h3>";
echo "</div>";
echo "<div class='col-xs-1 col-sm-2 col-md-3' >";
QRcode::png('https://bourseaux1000velos.avs44.com/?page=accessoires.php&modePage=gestion','./out/QRCODE_ACCESSOIRE_GEST.png',QR_ECLEVEL_L, 3);
echo "<img src='./out/QRCODE_ACCESSOIRE_GEST.png' width=300px/>";
echo "<h3>QRCODE accès Accessoire gestion</h3>";
echo "</div>";
echo "<div class='col-xs-1 col-sm-2 col-md-3' >";
QRcode::png('https://bourseaux1000velos.avs44.com/?page=accessoires.php','./out/QRCODE_ACCESSOIRE_SUIVI.png',QR_ECLEVEL_L, 3);
echo "<img src='./out/QRCODE_ACCESSOIRE_SUIVI.png' width=300px/>";
echo "<h3>QRCODE accès Accessoire suivi</h3>";
echo "</div>";
echo "</div>";
?>
</body>
</html>
