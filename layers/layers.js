var wms_layers = [];


        var lyr_OSMStandard_0 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'http://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_WaMunicipal_1 = new ol.format.GeoJSON();
var features_WaMunicipal_1 = format_WaMunicipal_1.readFeatures(json_WaMunicipal_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_WaMunicipal_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_WaMunicipal_1.addFeatures(features_WaMunicipal_1);
var lyr_WaMunicipal_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_WaMunicipal_1, 
                style: style_WaMunicipal_1,
                popuplayertitle: 'Wa Municipal',
                interactive: true,
                title: '<img src="styles/legend/WaMunicipal_1.png" /> Wa Municipal'
            });
var format_PublicParcels_2 = new ol.format.GeoJSON();
var features_PublicParcels_2 = format_PublicParcels_2.readFeatures(json_PublicParcels_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PublicParcels_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PublicParcels_2.addFeatures(features_PublicParcels_2);
var lyr_PublicParcels_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PublicParcels_2, 
                style: style_PublicParcels_2,
                popuplayertitle: 'Public Parcels',
                interactive: true,
                title: '<img src="styles/legend/PublicParcels_2.png" /> Public Parcels'
            });
var format_roads_3 = new ol.format.GeoJSON();
var features_roads_3 = format_roads_3.readFeatures(json_roads_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_roads_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_roads_3.addFeatures(features_roads_3);
var lyr_roads_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_roads_3, 
                style: style_roads_3,
                popuplayertitle: 'roads',
                interactive: true,
                title: '<img src="styles/legend/roads_3.png" /> roads'
            });

lyr_OSMStandard_0.setVisible(true);lyr_WaMunicipal_1.setVisible(true);lyr_PublicParcels_2.setVisible(true);lyr_roads_3.setVisible(true);
var layersList = [lyr_OSMStandard_0,lyr_WaMunicipal_1,lyr_PublicParcels_2,lyr_roads_3];
lyr_WaMunicipal_1.set('fieldAliases', {'district': 'district', });
lyr_PublicParcels_2.set('fieldAliases', {'parcel ID': 'parcel ID', 'owner': 'owner', 'status': 'status', });
lyr_roads_3.set('fieldAliases', {'name': 'name', 'type': 'type', });
lyr_WaMunicipal_1.set('fieldImages', {'district': 'TextEdit', });
lyr_PublicParcels_2.set('fieldImages', {'parcel ID': 'Range', 'owner': 'TextEdit', 'status': 'TextEdit', });
lyr_roads_3.set('fieldImages', {'name': 'TextEdit', 'type': 'TextEdit', });
lyr_WaMunicipal_1.set('fieldLabels', {'district': 'header label - always visible', });
lyr_PublicParcels_2.set('fieldLabels', {'parcel ID': 'header label - always visible', 'owner': 'header label - always visible', 'status': 'header label - always visible', });
lyr_roads_3.set('fieldLabels', {'name': 'header label - always visible', 'type': 'header label - always visible', });
lyr_roads_3.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});