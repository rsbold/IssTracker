let map;
let issDataSource;
let issLayer;

function initializeMap(mapsKey, zoom) {
    // Init the azure map
    atlas.setSubscriptionKey(mapsKey);

    // Create instance
    // Maps API key now passed in as argument
    map = new atlas.Map("mapDiv", {
        view: "Auto",
        center: [-2.268860,52.375900],
        zoom: zoom,
        authOptions: {
            authType: 'subscriptionKey',
            subscriptionKey: mapsKey
        }
    });

    
    map.events.add('ready', function() {
        map.controls.add(new atlas.control.StyleControl({
            mapStyles: ['road', 'grayscale_dark', 'night', 'satellite'],
            layout: 'list'
            }), {
                position: 'top-right'
            });

        issDataSource = new atlas.source.DataSource(null, {
            cluster: false
        });
        map.sources.add(issDataSource);

        issLayer = new atlas.layer.SymbolLayer(issDataSource, null, {
            iconOptions: {
                allowOverlap: true
            }
        });

        map.layers.add(issLayer, null);
    });    
}

function addIssLocation(latitude, longitude, keepIssCentred) {
    issDataSource.add(
        new atlas.data.Feature(
            new atlas.data.Point([longitude, latitude])
        )
    );
    if(keepIssCentred)
    {
        map.setCamera({
            center: [longitude, latitude]
        });
    }
}

function setMapDarkMode(isDarkMode) {
    if(isDarkMode) {
        map.setStyle({
            style: 'night'
        });
    } else {
        map.setStyle({
            style: 'road'
        });
    }
    localStorage.setItem("DarkMode", isDarkMode.toString());
}

function getDarkMode() {
    let darkMode = (localStorage.getItem("DarkMode") === "true");
    if(darkMode) {
        map.setStyle({
            style: 'night'
        });
    } else {
        map.setStyle({
            style: 'road'
        });
    }
    return darkMode;
}
