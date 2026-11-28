var wms_layers = [];


        var lyr_GoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_Zona_sur2_1 = new ol.format.GeoJSON();
var features_Zona_sur2_1 = format_Zona_sur2_1.readFeatures(json_Zona_sur2_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Zona_sur2_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Zona_sur2_1.addFeatures(features_Zona_sur2_1);
var lyr_Zona_sur2_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Zona_sur2_1, 
                style: style_Zona_sur2_1,
                popuplayertitle: 'Zona_sur2',
                interactive: true,
                title: '<img src="styles/legend/Zona_sur2_1.png" /> Zona_sur2'
            });
var format_Vias_sur_2 = new ol.format.GeoJSON();
var features_Vias_sur_2 = format_Vias_sur_2.readFeatures(json_Vias_sur_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Vias_sur_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Vias_sur_2.addFeatures(features_Vias_sur_2);
var lyr_Vias_sur_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Vias_sur_2, 
                style: style_Vias_sur_2,
                popuplayertitle: 'Vias_sur',
                interactive: false,
                title: '<img src="styles/legend/Vias_sur_2.png" /> Vias_sur'
            });

lyr_GoogleSatellite_0.setVisible(true);lyr_Zona_sur2_1.setVisible(true);lyr_Vias_sur_2.setVisible(true);
var layersList = [lyr_GoogleSatellite_0,lyr_Zona_sur2_1,lyr_Vias_sur_2];
lyr_Zona_sur2_1.set('fieldAliases', {'MACRODISTR': 'MACRODISTR', 'TIPO': 'TIPO', 'DISTRITOS': 'DISTRITOS', 'SUP_KM2': 'SUP_KM2', 'NUM_MACRO': 'NUM_MACRO', });
lyr_Vias_sur_2.set('fieldAliases', {'idvias': 'idvias', 'classid': 'classid', 'revisionnu': 'revisionnu', 'nombrevia': 'nombrevia', 'identifica': 'identifica', 'idpendient': 'idpendient', 'idmatcalle': 'idmatcalle', 'anchovia': 'anchovia', 'objectid_s': 'objectid_s', 'idtipovia': 'idtipovia', 'idusuario': 'idusuario', 'instrument': 'instrument', 'observacio': 'observacio', 'Pendiente': 'Pendiente', });
lyr_Zona_sur2_1.set('fieldImages', {'MACRODISTR': 'TextEdit', 'TIPO': 'TextEdit', 'DISTRITOS': 'TextEdit', 'SUP_KM2': 'TextEdit', 'NUM_MACRO': 'TextEdit', });
lyr_Vias_sur_2.set('fieldImages', {'idvias': 'TextEdit', 'classid': 'TextEdit', 'revisionnu': 'TextEdit', 'nombrevia': 'TextEdit', 'identifica': 'TextEdit', 'idpendient': 'TextEdit', 'idmatcalle': 'TextEdit', 'anchovia': 'TextEdit', 'objectid_s': 'TextEdit', 'idtipovia': 'TextEdit', 'idusuario': 'TextEdit', 'instrument': 'TextEdit', 'observacio': 'TextEdit', 'Pendiente': 'TextEdit', });
lyr_Zona_sur2_1.set('fieldLabels', {'MACRODISTR': 'inline label - always visible', 'TIPO': 'inline label - always visible', 'DISTRITOS': 'inline label - always visible', 'SUP_KM2': 'inline label - always visible', 'NUM_MACRO': 'inline label - always visible', });
lyr_Vias_sur_2.set('fieldLabels', {'idvias': 'no label', 'classid': 'no label', 'revisionnu': 'no label', 'nombrevia': 'no label', 'identifica': 'no label', 'idpendient': 'no label', 'idmatcalle': 'no label', 'anchovia': 'no label', 'objectid_s': 'no label', 'idtipovia': 'no label', 'idusuario': 'no label', 'instrument': 'no label', 'observacio': 'no label', 'Pendiente': 'no label', });
lyr_Vias_sur_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});