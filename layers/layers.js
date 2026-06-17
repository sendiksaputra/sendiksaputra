var wms_layers = [];


        var lyr_GoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_POLYGON_1 = new ol.format.GeoJSON();
var features_POLYGON_1 = format_POLYGON_1.readFeatures(json_POLYGON_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_POLYGON_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_POLYGON_1.addFeatures(features_POLYGON_1);
var lyr_POLYGON_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_POLYGON_1, 
                style: style_POLYGON_1,
                popuplayertitle: 'POLYGON',
                interactive: true,
                title: '<img src="styles/legend/POLYGON_1.png" /> POLYGON'
            });
var format_TUGASSURVEIKONDISIWATERMETERPELANGGANPDAMDIPERUMAHANDUKU20260617_2 = new ol.format.GeoJSON();
var features_TUGASSURVEIKONDISIWATERMETERPELANGGANPDAMDIPERUMAHANDUKU20260617_2 = format_TUGASSURVEIKONDISIWATERMETERPELANGGANPDAMDIPERUMAHANDUKU20260617_2.readFeatures(json_TUGASSURVEIKONDISIWATERMETERPELANGGANPDAMDIPERUMAHANDUKU20260617_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_TUGASSURVEIKONDISIWATERMETERPELANGGANPDAMDIPERUMAHANDUKU20260617_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_TUGASSURVEIKONDISIWATERMETERPELANGGANPDAMDIPERUMAHANDUKU20260617_2.addFeatures(features_TUGASSURVEIKONDISIWATERMETERPELANGGANPDAMDIPERUMAHANDUKU20260617_2);
var lyr_TUGASSURVEIKONDISIWATERMETERPELANGGANPDAMDIPERUMAHANDUKU20260617_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_TUGASSURVEIKONDISIWATERMETERPELANGGANPDAMDIPERUMAHANDUKU20260617_2, 
                style: style_TUGASSURVEIKONDISIWATERMETERPELANGGANPDAMDIPERUMAHANDUKU20260617_2,
                popuplayertitle: 'TUGAS SURVEI KONDISI WATER METER PELANGGAN PDAM DI PERUMAHAN DUKU 2026-06-17',
                interactive: true,
                title: '<img src="styles/legend/TUGASSURVEIKONDISIWATERMETERPELANGGANPDAMDIPERUMAHANDUKU20260617_2.png" /> TUGAS SURVEI KONDISI WATER METER PELANGGAN PDAM DI PERUMAHAN DUKU 2026-06-17'
            });
var format_JARINGANPIPATERBARU_3 = new ol.format.GeoJSON();
var features_JARINGANPIPATERBARU_3 = format_JARINGANPIPATERBARU_3.readFeatures(json_JARINGANPIPATERBARU_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JARINGANPIPATERBARU_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JARINGANPIPATERBARU_3.addFeatures(features_JARINGANPIPATERBARU_3);
var lyr_JARINGANPIPATERBARU_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JARINGANPIPATERBARU_3, 
                style: style_JARINGANPIPATERBARU_3,
                popuplayertitle: 'JARINGAN PIPA TERBARU',
                interactive: true,
    title: 'JARINGAN PIPA TERBARU<br />\
    <img src="styles/legend/JARINGANPIPATERBARU_3_0.png" /> 100<br />\
    <img src="styles/legend/JARINGANPIPATERBARU_3_1.png" /> 50<br />\
    <img src="styles/legend/JARINGANPIPATERBARU_3_2.png" /> 75<br />\
    <img src="styles/legend/JARINGANPIPATERBARU_3_3.png" /> <br />' });
var format_TUGASSURVEIKONDISIWATERMETERPELANGGANPDAMDIPERUMAHANDUKU20260617_4 = new ol.format.GeoJSON();
var features_TUGASSURVEIKONDISIWATERMETERPELANGGANPDAMDIPERUMAHANDUKU20260617_4 = format_TUGASSURVEIKONDISIWATERMETERPELANGGANPDAMDIPERUMAHANDUKU20260617_4.readFeatures(json_TUGASSURVEIKONDISIWATERMETERPELANGGANPDAMDIPERUMAHANDUKU20260617_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_TUGASSURVEIKONDISIWATERMETERPELANGGANPDAMDIPERUMAHANDUKU20260617_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_TUGASSURVEIKONDISIWATERMETERPELANGGANPDAMDIPERUMAHANDUKU20260617_4.addFeatures(features_TUGASSURVEIKONDISIWATERMETERPELANGGANPDAMDIPERUMAHANDUKU20260617_4);
var lyr_TUGASSURVEIKONDISIWATERMETERPELANGGANPDAMDIPERUMAHANDUKU20260617_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_TUGASSURVEIKONDISIWATERMETERPELANGGANPDAMDIPERUMAHANDUKU20260617_4, 
                style: style_TUGASSURVEIKONDISIWATERMETERPELANGGANPDAMDIPERUMAHANDUKU20260617_4,
                popuplayertitle: 'TUGAS SURVEI KONDISI WATER METER PELANGGAN PDAM DI PERUMAHAN DUKU 2026-06-17',
                interactive: true,
                title: '<img src="styles/legend/TUGASSURVEIKONDISIWATERMETERPELANGGANPDAMDIPERUMAHANDUKU20260617_4.png" /> TUGAS SURVEI KONDISI WATER METER PELANGGAN PDAM DI PERUMAHAN DUKU 2026-06-17'
            });

lyr_GoogleSatellite_0.setVisible(true);lyr_POLYGON_1.setVisible(true);lyr_TUGASSURVEIKONDISIWATERMETERPELANGGANPDAMDIPERUMAHANDUKU20260617_2.setVisible(true);lyr_JARINGANPIPATERBARU_3.setVisible(true);lyr_TUGASSURVEIKONDISIWATERMETERPELANGGANPDAMDIPERUMAHANDUKU20260617_4.setVisible(true);
var layersList = [lyr_GoogleSatellite_0,lyr_POLYGON_1,lyr_TUGASSURVEIKONDISIWATERMETERPELANGGANPDAMDIPERUMAHANDUKU20260617_2,lyr_JARINGANPIPATERBARU_3,lyr_TUGASSURVEIKONDISIWATERMETERPELANGGANPDAMDIPERUMAHANDUKU20260617_4];
lyr_POLYGON_1.set('fieldAliases', {'id': 'id', 'NAMA PEL': 'NAMA PEL', 'STATUS': 'STATUS', 'Golongan': 'Golongan', });
lyr_TUGASSURVEIKONDISIWATERMETERPELANGGANPDAMDIPERUMAHANDUKU20260617_2.set('fieldAliases', {'Deployment': 'Deployment', 'Enumerator': 'Enumerator', 'Status': 'Status', 'Response Code': 'Response Code', 'Drafted On': 'Drafted On', 'Submitted On': 'Submitted On', 'Draft Name': 'Draft Name', 'Last Modified On': 'Last Modified On', 'Last Modified By': 'Last Modified By', 'Approval Level': 'Approval Level', 'Rejection message': 'Rejection message', 'Number of Rejections': 'Number of Rejections', 'Number of Edits': 'Number of Edits', 'IP Address': 'IP Address', 'Nama Surveyor': 'Nama Surveyor', 'Kelas': 'Kelas', 'Kelompok': 'Kelompok', 'Nama Pelanggan': 'Nama Pelanggan', 'ID Pelanggan': 'ID Pelanggan', 'Alamat': 'Alamat', 'Merek Water Meter': 'Merek Water Meter', 'Merek Water Meter (Lain (silakan spesifikasikan sesuai di lapangan)) - specify': 'Merek Water Meter (Lain (silakan spesifikasikan sesuai di lapangan)) - specify', 'Kondisi Water Meter': 'Kondisi Water Meter', 'Kondisi Water Meter (Lain (silakan spesifikasikan sesuai di lapangan)) - specify': 'Kondisi Water Meter (Lain (silakan spesifikasikan sesuai di lapangan)) - specify', 'Angka Stan Water Meter': 'Angka Stan Water Meter', 'Foto Water Meter Jarak Dekat': 'Foto Water Meter Jarak Dekat', 'Foto Water Meter Jarak jauh': 'Foto Water Meter Jarak jauh', 'Foto Rumah Pelanggan': 'Foto Rumah Pelanggan', 'Titik Koordinat Water Meter / Rumah Pelanggan (latitude)': 'Titik Koordinat Water Meter / Rumah Pelanggan (latitude)', 'Titik Koordinat Water Meter / Rumah Pelanggan (longitude)': 'Titik Koordinat Water Meter / Rumah Pelanggan (longitude)', 'Titik Koordinat Water Meter / Rumah Pelanggan (method)': 'Titik Koordinat Water Meter / Rumah Pelanggan (method)', 'Titik Koordinat Water Meter / Rumah Pelanggan (administrative region)': 'Titik Koordinat Water Meter / Rumah Pelanggan (administrative region)', 'Titik Koordinat Water Meter / Rumah Pelanggan (accuracy)': 'Titik Koordinat Water Meter / Rumah Pelanggan (accuracy)', 'Titik Koordinat Water Meter / Rumah Pelanggan (altitude)': 'Titik Koordinat Water Meter / Rumah Pelanggan (altitude)', 'Catatan': 'Catatan', });
lyr_JARINGANPIPATERBARU_3.set('fieldAliases', {'DIAMETER': 'DIAMETER', 'JENIS PIPA': 'JENIS PIPA', 'TGL PASANG': 'TGL PASANG', });
lyr_TUGASSURVEIKONDISIWATERMETERPELANGGANPDAMDIPERUMAHANDUKU20260617_4.set('fieldAliases', {'Deployment': 'Deployment', 'Enumerator': 'Enumerator', 'Status': 'Status', 'Response Code': 'Response Code', 'Drafted On': 'Drafted On', 'Submitted On': 'Submitted On', 'Draft Name': 'Draft Name', 'Last Modified On': 'Last Modified On', 'Last Modified By': 'Last Modified By', 'Approval Level': 'Approval Level', 'Rejection message': 'Rejection message', 'Number of Rejections': 'Number of Rejections', 'Number of Edits': 'Number of Edits', 'IP Address': 'IP Address', 'Nama Surveyor': 'Nama Surveyor', 'Kelas': 'Kelas', 'Kelompok': 'Kelompok', 'Nama Pelanggan': 'Nama Pelanggan', 'ID Pelanggan': 'ID Pelanggan', 'Alamat': 'Alamat', 'Merek Water Meter': 'Merek Water Meter', 'Merek Water Meter (Lain (silakan spesifikasikan sesuai di lapangan)) - specify': 'Merek Water Meter (Lain (silakan spesifikasikan sesuai di lapangan)) - specify', 'Kondisi Water Meter': 'Kondisi Water Meter', 'Kondisi Water Meter (Lain (silakan spesifikasikan sesuai di lapangan)) - specify': 'Kondisi Water Meter (Lain (silakan spesifikasikan sesuai di lapangan)) - specify', 'Angka Stan Water Meter': 'Angka Stan Water Meter', 'Foto Water Meter Jarak Dekat': 'Foto Water Meter Jarak Dekat', 'Foto Water Meter Jarak jauh': 'Foto Water Meter Jarak jauh', 'Foto Rumah Pelanggan': 'Foto Rumah Pelanggan', 'Titik Koordinat Water Meter / Rumah Pelanggan (latitude)': 'Titik Koordinat Water Meter / Rumah Pelanggan (latitude)', 'Titik Koordinat Water Meter / Rumah Pelanggan (longitude)': 'Titik Koordinat Water Meter / Rumah Pelanggan (longitude)', 'Titik Koordinat Water Meter / Rumah Pelanggan (method)': 'Titik Koordinat Water Meter / Rumah Pelanggan (method)', 'Titik Koordinat Water Meter / Rumah Pelanggan (administrative region)': 'Titik Koordinat Water Meter / Rumah Pelanggan (administrative region)', 'Titik Koordinat Water Meter / Rumah Pelanggan (accuracy)': 'Titik Koordinat Water Meter / Rumah Pelanggan (accuracy)', 'Titik Koordinat Water Meter / Rumah Pelanggan (altitude)': 'Titik Koordinat Water Meter / Rumah Pelanggan (altitude)', 'Catatan': 'Catatan', });
lyr_POLYGON_1.set('fieldImages', {'id': 'TextEdit', 'NAMA PEL': 'TextEdit', 'STATUS': 'TextEdit', 'Golongan': 'ValueMap', });
lyr_TUGASSURVEIKONDISIWATERMETERPELANGGANPDAMDIPERUMAHANDUKU20260617_2.set('fieldImages', {'Deployment': '', 'Enumerator': '', 'Status': '', 'Response Code': '', 'Drafted On': '', 'Submitted On': '', 'Draft Name': '', 'Last Modified On': '', 'Last Modified By': '', 'Approval Level': '', 'Rejection message': '', 'Number of Rejections': '', 'Number of Edits': '', 'IP Address': '', 'Nama Surveyor': '', 'Kelas': '', 'Kelompok': '', 'Nama Pelanggan': '', 'ID Pelanggan': '', 'Alamat': '', 'Merek Water Meter': '', 'Merek Water Meter (Lain (silakan spesifikasikan sesuai di lapangan)) - specify': '', 'Kondisi Water Meter': '', 'Kondisi Water Meter (Lain (silakan spesifikasikan sesuai di lapangan)) - specify': '', 'Angka Stan Water Meter': '', 'Foto Water Meter Jarak Dekat': '', 'Foto Water Meter Jarak jauh': '', 'Foto Rumah Pelanggan': '', 'Titik Koordinat Water Meter / Rumah Pelanggan (latitude)': '', 'Titik Koordinat Water Meter / Rumah Pelanggan (longitude)': '', 'Titik Koordinat Water Meter / Rumah Pelanggan (method)': '', 'Titik Koordinat Water Meter / Rumah Pelanggan (administrative region)': '', 'Titik Koordinat Water Meter / Rumah Pelanggan (accuracy)': '', 'Titik Koordinat Water Meter / Rumah Pelanggan (altitude)': '', 'Catatan': '', });
lyr_JARINGANPIPATERBARU_3.set('fieldImages', {'DIAMETER': 'ValueMap', 'JENIS PIPA': 'ValueMap', 'TGL PASANG': 'DateTime', });
lyr_TUGASSURVEIKONDISIWATERMETERPELANGGANPDAMDIPERUMAHANDUKU20260617_4.set('fieldImages', {'Deployment': '', 'Enumerator': '', 'Status': '', 'Response Code': '', 'Drafted On': '', 'Submitted On': '', 'Draft Name': '', 'Last Modified On': '', 'Last Modified By': '', 'Approval Level': '', 'Rejection message': '', 'Number of Rejections': '', 'Number of Edits': '', 'IP Address': '', 'Nama Surveyor': '', 'Kelas': '', 'Kelompok': '', 'Nama Pelanggan': '', 'ID Pelanggan': '', 'Alamat': '', 'Merek Water Meter': '', 'Merek Water Meter (Lain (silakan spesifikasikan sesuai di lapangan)) - specify': '', 'Kondisi Water Meter': '', 'Kondisi Water Meter (Lain (silakan spesifikasikan sesuai di lapangan)) - specify': '', 'Angka Stan Water Meter': '', 'Foto Water Meter Jarak Dekat': '', 'Foto Water Meter Jarak jauh': '', 'Foto Rumah Pelanggan': '', 'Titik Koordinat Water Meter / Rumah Pelanggan (latitude)': '', 'Titik Koordinat Water Meter / Rumah Pelanggan (longitude)': '', 'Titik Koordinat Water Meter / Rumah Pelanggan (method)': '', 'Titik Koordinat Water Meter / Rumah Pelanggan (administrative region)': '', 'Titik Koordinat Water Meter / Rumah Pelanggan (accuracy)': '', 'Titik Koordinat Water Meter / Rumah Pelanggan (altitude)': '', 'Catatan': '', });
lyr_POLYGON_1.set('fieldLabels', {'id': 'no label', 'NAMA PEL': 'no label', 'STATUS': 'no label', 'Golongan': 'no label', });
lyr_TUGASSURVEIKONDISIWATERMETERPELANGGANPDAMDIPERUMAHANDUKU20260617_2.set('fieldLabels', {'Deployment': 'no label', 'Enumerator': 'no label', 'Status': 'no label', 'Response Code': 'no label', 'Drafted On': 'no label', 'Submitted On': 'no label', 'Draft Name': 'no label', 'Last Modified On': 'no label', 'Last Modified By': 'no label', 'Approval Level': 'no label', 'Rejection message': 'no label', 'Number of Rejections': 'no label', 'Number of Edits': 'no label', 'IP Address': 'no label', 'Nama Surveyor': 'no label', 'Kelas': 'no label', 'Kelompok': 'no label', 'Nama Pelanggan': 'no label', 'ID Pelanggan': 'no label', 'Alamat': 'no label', 'Merek Water Meter': 'no label', 'Merek Water Meter (Lain (silakan spesifikasikan sesuai di lapangan)) - specify': 'no label', 'Kondisi Water Meter': 'no label', 'Kondisi Water Meter (Lain (silakan spesifikasikan sesuai di lapangan)) - specify': 'no label', 'Angka Stan Water Meter': 'no label', 'Foto Water Meter Jarak Dekat': 'no label', 'Foto Water Meter Jarak jauh': 'no label', 'Foto Rumah Pelanggan': 'no label', 'Titik Koordinat Water Meter / Rumah Pelanggan (latitude)': 'no label', 'Titik Koordinat Water Meter / Rumah Pelanggan (longitude)': 'no label', 'Titik Koordinat Water Meter / Rumah Pelanggan (method)': 'no label', 'Titik Koordinat Water Meter / Rumah Pelanggan (administrative region)': 'no label', 'Titik Koordinat Water Meter / Rumah Pelanggan (accuracy)': 'no label', 'Titik Koordinat Water Meter / Rumah Pelanggan (altitude)': 'no label', 'Catatan': 'no label', });
lyr_JARINGANPIPATERBARU_3.set('fieldLabels', {'DIAMETER': 'no label', 'JENIS PIPA': 'no label', 'TGL PASANG': 'no label', });
lyr_TUGASSURVEIKONDISIWATERMETERPELANGGANPDAMDIPERUMAHANDUKU20260617_4.set('fieldLabels', {'Deployment': 'no label', 'Enumerator': 'no label', 'Status': 'no label', 'Response Code': 'no label', 'Drafted On': 'no label', 'Submitted On': 'no label', 'Draft Name': 'no label', 'Last Modified On': 'no label', 'Last Modified By': 'no label', 'Approval Level': 'no label', 'Rejection message': 'no label', 'Number of Rejections': 'no label', 'Number of Edits': 'no label', 'IP Address': 'no label', 'Nama Surveyor': 'no label', 'Kelas': 'no label', 'Kelompok': 'no label', 'Nama Pelanggan': 'no label', 'ID Pelanggan': 'no label', 'Alamat': 'no label', 'Merek Water Meter': 'no label', 'Merek Water Meter (Lain (silakan spesifikasikan sesuai di lapangan)) - specify': 'no label', 'Kondisi Water Meter': 'no label', 'Kondisi Water Meter (Lain (silakan spesifikasikan sesuai di lapangan)) - specify': 'no label', 'Angka Stan Water Meter': 'no label', 'Foto Water Meter Jarak Dekat': 'no label', 'Foto Water Meter Jarak jauh': 'no label', 'Foto Rumah Pelanggan': 'no label', 'Titik Koordinat Water Meter / Rumah Pelanggan (latitude)': 'no label', 'Titik Koordinat Water Meter / Rumah Pelanggan (longitude)': 'no label', 'Titik Koordinat Water Meter / Rumah Pelanggan (method)': 'no label', 'Titik Koordinat Water Meter / Rumah Pelanggan (administrative region)': 'no label', 'Titik Koordinat Water Meter / Rumah Pelanggan (accuracy)': 'no label', 'Titik Koordinat Water Meter / Rumah Pelanggan (altitude)': 'no label', 'Catatan': 'no label', });
lyr_TUGASSURVEIKONDISIWATERMETERPELANGGANPDAMDIPERUMAHANDUKU20260617_4.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});