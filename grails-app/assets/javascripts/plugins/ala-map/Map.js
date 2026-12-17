/**
 * @namespace
 */
var ALA = ALA || {};

/**
 * @class
 * @memberOf ALA
 */
ALA.MapConstants = {
    /**
     * Types of drawing objects
     */
    DRAW_TYPE: {
        POINT_TYPE: "Point",
        CIRCLE_TYPE: "Circle",
        CIRCLE_MARKER_TYPE: "CircleMarker",
        MARKER_TYPE: "Marker",
        POLYGON_TYPE: "Polygon",
        LINE_TYPE: "LineString"
    },

    /**
     * Types of layers
     */
    LAYER_TYPE: {
        MARKER: "marker"
    }
};

/**
 * Object for interacting with a generic map.
 *
 * <p/>
 * <b>Options</b>
 * <ul>
 *  <li><code>autoZIndex</code> If true, the control will assign zIndexes in increasing order to all of its layers so that the order is preserved when switching them on/off. Default: true</li>
 *  <li><code>preserveZIndex</code> If true, a added layer will not be brought to front. It will be at the zIndex assigned. Default: false</li>
 *  <li><code>baseLayer</code> The base layer shown by default.
 *  Can be one of:
 *  - a Leaflet.Layer object, or
 *  - a string containing the name of one of the built-in base layers.
 *  Available built-in base layers: 'Minimal', 'WorldImagery', 'Detailed', 'Topographic'.
 *  Default: 'Minimal'.
 *  </li>
 *  <li><code>otherLayers</code> Specifies the base layers that will be available (including the default baseLayer).
 *  This is an object, where the keys are the display text, and values are either:
 *  - a Leaflet.Layer object, or
 *  - the name of one of the built-in base layers.
 *  Default: {'Minimal': 'Minimal', 'World Imagery': 'WorldImagery'}.
 *  </li>
 *  <li><code>overlays</code> Specify the overlays that should be added to map. The expected format is
 *   {
 *      'Australian Corals': L.tileLayer.wms
 *   }
 *  </li>
 *  <li>
 *  <code>overlayLayersSelectedByDefault</code> List of overlays to be shown on map by default. This works in conjunction
 *  with 'overlays' option. Overlays not on this list will have a checkbox to show on map. The expected format is
 *  ['Australian Corals']
 *  </li>
 *  <li><code>center</code> Centre position of the map. Default: -28, 134</li>
 *  <li><code>zoom</code> the initial zoom level. Default: 4</li>
 *  <li><code>maxZoom</code> the maximum allowed zoom level. Default: 21</li>
 *  <li><code>maxAutoZoom</code> the maximum zoom level to automatically zoom to (when zoomToObject = true). Default: 15</li>
 *  <li><code>defaultLayersControl</code> true to use the default layers control, false to use your own. Default: true</li>
 *  <li><code>addLayersControlHeading</code> true to add heading to base layer and overlay sections of the selector, false to use your own. Default: false</li>
 *  <li><code>scrollWheelZoom</code> whether to enable zooming in/out by scrolling the mouse. Default: false</li>
 *  <li><code>fullscreenControl</code> whether to include a full-screen option. Default: true</li>
 *  <li><code>fullscreenControlOptions:</code>
 *      <ul>
 *          <li><code>position</code> position of the button on the map. Default: topleft</li>
 *      </ul>
 *  <li><code>drawControl</code> whether to include drawing controls or not. Default: true</li>
 *  <li><code>drawOptions</code> if drawing control is to be included, then specify options to pass to drawing control here.</li>
 *  <li><code>editOptions</code> if edit option in drawing control is enabled, then specify options to pass to edit control here.</li>
 *  <li><code>allowSelfIntersection</code> whether to allow self-intersecting polygons to be drawn. Default: false</li>
 *  <li><code>singleDraw</code> whether to allow more than 1 shape or region to be drawn at a time. This does NOT apply to markers - only layers and other shapes. See also singleMarker and markerOrShapeNotBoth. Default: true</li>
 *  <li><code>singleMarker</code> whether to allow more than 1 marker to be drawn at a time.. Default: true</li>
 *  <li><code>markerZoomToMax</code> whether to allow zoom to maximum permitted level of current base layer</li>
 *  <li><code>markerOrShapeNotBoth</code> whether to allow users to draw both markers and regions/shapes at the same time. Default: true</li>
 *  <li><code>showFitBoundsToggle</code> whether to include a button to toggle between the initial map zoom and the bounds of the data. Default: false</li>
 *  <li><code>useMyLocation</code> whether to include a "Use My Location" button to place a marker on the map at the user's location. Default: true</li>
 *  <li><code>repairGeometry</code> adds a control that will attempt to repair invalid geometries. Default: false</li>
 *  <li><code>addGeometryFromLocalFile</code> add a shape from a file. Accepted formats are shapefile, geojson, kml, gpx.  Default: false</li>
 *  <li><code>simplifyImportedShapes</code> True to simplify shapes imported from files. Only relevant if addGeometryFromLocalFile = true. Default: false</li>
 *  <li><code>simplifyOptions</code> Options to pass to the turf's simplify method. Only relevant if addGeometryFromLocalFile = true and simplifyImportedShapes = true. Default: {tolerance: 0.001, highQuality: true, mutate: true}</li>
 *  <li><code>flattenMultiGeometries</code> True to flatten MultiPolygons, MultiLineStrings and MultiPoint into individual Polygons and LineStrings. Only relevant if addGeometryFromLocalFile = true. Default: false</li>
 *  <li><code>validateImportedShapes</code> a function that will return a Promise that resolves to {success, message} response object with success=true if the imported shape passes validation, or success=false if the shape fails validation. Only relevant if addGeometryFromLocalFile = true. Default: null</li>
 *  <li><code>addAllFeaturesFromFile</code> True to add all features from a file, rather than show a modal dialog that lets users pick features to add. Only relevant if addGeometryFromLocalFile = true. Default: true</li>
 *  <li><code>allowSearchLocationByAddress</code> whether to allow the user to search by address to place a marker on the map. Default: true</li>
 *  <li><code>allowSearchRegionByAddress</code> whether to allow the user to search by address to draw a polygon on the map. Default: true</li>
 *  <li><code>geocodeRegionOptions</code> additional configuration options when using the allowSearchRegionByAddress control. Only relevant when allowSearchRegionByAddress = true:</li>
 *      <ul>
 *          <li><code>pointToCircle</code> true to render any point locations returned by the geocode service as circles. Default: true</li>
 *          <li><code>pointRadiusMeters</code> The radius of the circle to use when pointToCircle = true. Units are in meters. Default: 500</li>
 *      </ul>
 *  <li><code>zoomToObject</code> whether to automatically fit the map to the bounds of a new object when added. Default: true</li>
 *  <li><code>draggableMarkers</code> whether to allow point markers to be draggable by default. Default: true</li>
 *  <li><code>wmsFeatureUrl</code> the URL to call to fetch features of a WMS layer (e.g. http://spatial-dev.ala.org.au/geoserver/wms/reflect?). The PID will be appended to this URL. Default: </li>
 *  <li><code>wmsLayerUrl</code> the URL to call to retrieve a WMS layer. The PID will be appended to this URL. Default: </li>
 *  <li><code>style</code> default style to use for drawn shapes. Default: {weight: 4, fillOpacity: 0.5, color: "#000"}</li>
 *  <li><code>sleep</code> True to disable mouse wheel zooming once the mouse has been out of the map for a certain time. Clicking in the map re-enables it. Overrides scrollWheelZoom. Default: true</li>
 *  <li><code>sleepTime</code> Time (milliseconds) until the map 'sleeps' up after the mouse moves away from the map. Only relevant if sleep = true. Default: 750</li>
 *  <li><code>hoverToWake</code> True to wake the map up after the mouse has been held over the map for a certain time (wakeTime). Only relevant if sleep = true. Default: true</li>
 *  <li><code>wakeTime</code> Time (milliseconds) until the map wakes up after mouse over. Only relevant if sleep = true and hoverToWake = true. Default: 750</li>
 *  <li><code>sleepNote</code> True to display text over the map when it is sleeping. Only relevant if sleep = true. Default: false</li>
 *  <li><code>sleepOpacity</code> Opacity of the sleep text. Only relevant if sleep = true and sleepNote = true. Default: 0.7</li>
 *  <li><code>wakeMessage</code> Text to display over the map when it is sleeping. Only relevant if sleep = true and sleepNote = true. Default: 'Click or hover to wake'.</li>
 *  <li><code>trackWindowHeight<code> Map will adjust its height according to the height of browser window when set to true. Default: false. </li>
 *  <li><code>minMapHeight</code> The height of map will not go below this value. It is only active when trackWindowHeight is true. Default: 250. </li>
 *  <li><code>tooltipOptions</code> Options passed while creating Leaflet tooltip. Tooltip is created only if GeoJSON has a property by name tooltipContent. </li>
 *  <li><code>assignNameEnabled</code> If true, the map will assign a name to the drawn shapes. Default: true</li>
 *  <li><code>invalidStyle</code> styling of shape when a geometry is found to be invalid. Default: { color: '#f00', fillOpacity: 0.2, weight: 3 }</li>
 *  <li><code>fadeAnimation</code> Whether to animate fading. Default: false</li>
 *  <li><code>zoomAnimation</code> Whether to animate zooming. Default: false</li>
 *  <li><code>markerZoomAnimation</code> Whether to animate marker zooming. Default: false</li>
 * </ul>
 *
 * @class
 * @memberOf ALA
 * @param {String} id Unique id of the map container div. Mandatory.
 * @param {Object} options Configuration options for the map. Optional - sensible defaults will be used if not provided. See the list above.
 */
ALA.Map = function (id, options) {
    var self = this;

    self.DEFAULT_CENTRE = {
        lat: -28,
        lng: 134
    };

    var DEFAULT_ZOOM = 4;
    var SINGLE_POINT_ZOOM = 16;
    var MAX_AUTO_ZOOM = 15;
    var DEFAULT_MAX_ZOOM = 21;
    var DEFAULT_OPACITY = 0.5;
    var DEFAULT_LINE_WEIGHT = 4;
    var DEFAULT_FILL_COLOUR = "#000";
    var DEFAULT_MAP_HEIGHT_BUFFER = 40;
    var PROPERTIES_TO_REMOVE = ["featureId", "tempSiteId", "siteId", "id", "originalId"];

    // There is a bug with Leaflet prior to v1.0 which causes drawing issues with animations enabled.
    // E.g. Calling fitBounds multiple times sometimes causes the drawing of the map to fail, usually leaving some or
    // all of the base tile layer's tiles out. Until that is fixed, we will disable animations.
    // https://github.com/Leaflet/Leaflet/issues/3249
    var ANIMATE = false;

    var DEFAULT_SHAPE_OPTIONS = {
        weight: DEFAULT_LINE_WEIGHT,
        fillOpacity: DEFAULT_OPACITY,
        color: DEFAULT_FILL_COLOUR
    };

    var AVAILABLE_BASE_LAYERS = {
        Minimal: {
            // See https://cartodb.com/location-data-services/basemaps/
            url: 'https://cartodb-basemaps-{s}.global.ssl.fastly.net/light_all/{z}/{x}/{y}.png',
            title: 'Minimal',
            defaultSelected: true,
            defaultInList: true,
            options: {
                subdomains: "abcd",
                attribution: 'Map data &copy; <a target="_blank" rel="noopener noreferrer" href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>, imagery &copy; <a target="_blank" rel="noopener noreferrer" href="https://cartodb.com/attributions">CartoDB</a>',
                maxZoom: DEFAULT_MAX_ZOOM,
                maxNativeZoom: 21
            }
        },
        WorldImagery: {
            // see https://www.arcgis.com/home/item.html?id=10df2279f9684e4a9f6a7f08febac2a9
            url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
            title: 'World Imagery',
            defaultSelected: false,
            defaultInList: true,
            options: {
                attribution: '<a target="_blank" rel="noopener noreferrer" href="https://www.arcgis.com/home/item.html?id=10df2279f9684e4a9f6a7f08febac2a9">Tiles from Esri</a> &mdash; Sources: Esri, DigitalGlobe, Earthstar Geographics, CNES/Airbus DS, GeoEye, USDA FSA, USGS, Aerogrid, IGN, IGP, and the GIS User Community',
                maxZoom: DEFAULT_MAX_ZOOM,
                maxNativeZoom: 17
            }
        },
        Detailed: {
            // see https://wiki.openstreetmap.org/wiki/Standard_tile_layer
            url: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
            title: 'Detailed',
            defaultSelected: false,
            defaultInList: false,
            options: {
                subdomains: "abc",
                attribution: '&copy; <a target="_blank" rel="noopener noreferrer" href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>',
                maxZoom: DEFAULT_MAX_ZOOM,
                maxNativeZoom: 18
            }
        },
        Topographic: {
            // see https://www.arcgis.com/home/item.html?id=30e5fe3149c34df1ba922e6f5bbf808f
            url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}',
            title: 'Topographic',
            defaultSelected: false,
            defaultInList: false,
            options: {
                attribution: '<a target="_blank" rel="noopener noreferrer" href="https://www.arcgis.com/home/item.html?id=30e5fe3149c34df1ba922e6f5bbf808f">Tiles from Esri</a> &mdash; Sources: Esri, HERE, Garmin, Intermap, INCREMENT P, GEBCO, USGS, FAO, NPS, NRCAN, GeoBase, IGN, Kadaster NL, Ordnance Survey, Esri Japan, METI, Esri China (Hong Kong), &copy; OpenStreetMap contributors, GIS User Community',
                maxZoom: DEFAULT_MAX_ZOOM,
                maxNativeZoom: 17
            }
        }
    };

    var DEFAULT_LAYER_CONTROL_OPTIONS = {
        position: "topright"
    };

    var DEFAULT_DRAW_OPTIONS = {
        polyline: false,
        polygon: {
            allowIntersection: false,
            shapeOptions: DEFAULT_SHAPE_OPTIONS
        },
        rectangle: {
            shapeOptions: DEFAULT_SHAPE_OPTIONS
        },
        circle: {
            shapeOptions: DEFAULT_SHAPE_OPTIONS
        },
        circlemarker: false,
        edit: true
    };

    var DEFAULT_EDIT_DRAW_OPTIONS = {
        featureGroup: undefined,
        poly: {
            allowIntersection: false
        }
    };

    var HIDDEN_LAYER = {
        weight: 0,
        fillOpacity: 0
    };

    var VISIBLE_LAYER = {
        weight: DEFAULT_LINE_WEIGHT,
        fillOpacity: DEFAULT_OPACITY,
        color: DEFAULT_FILL_COLOUR
    };

    var DEFAULT_WMS_PROPERTIES = {
        tiled: true,
        format: 'image/png',
        opacity: 0.5,
        transparent: true,
        layers: "ALA:Objects",
        version: "1.1.1",
        srs: "EPSG:900913"
    };

    var DEFAULT_SIMPLIFICATION_OPTIONS = {
        tolerance: 0.00001,
        stepSize: 5,
        maxAttempts: 7,
        maxPoints: 2000,
        highQuality: true,
        mutate: true
    }

    var DEFAULT_TOOLTIP_OPTIONS = {
        sticky: true,
        permanent: false
    }

    /**
     * Default Map options
     *
     * @memberOf ALA.Map
     * @var
     */
    var DEFAULT_OPTIONS = {
        center: [self.DEFAULT_CENTRE.lat, self.DEFAULT_CENTRE.lng],
        zoom: DEFAULT_ZOOM,
        maxZoom: DEFAULT_MAX_ZOOM,
        maxAutoZoom: MAX_AUTO_ZOOM,
        defaultLayersControl: true,
        addLayersControlHeading: false,
        scrollWheelZoom: false,
        fullscreenControl: true,
        fullscreenControlOptions: {
            position: 'topleft'
        },
        fadeAnimation: ANIMATE,
        zoomAnimation: ANIMATE,
        markerZoomAnimation: ANIMATE,
        drawControl: true,
        singleDraw: true,
        singleMarker: true,
        markerOrShapeNotBoth: true,
        showFitBoundsToggle: false,
        useMyLocation: true,
        allowSearchLocationByAddress: true,
        allowSearchRegionByAddress: true,
        geocodeRegionOptions: {
            pointToCircle: true,
            pointRadiusMeters: 500
        },
        zoomToObject: true,
        worldCopyJump: true,
        draggableMarkers: true,
        showReset: true,
        wmsLayerUrl: null,
        wmsFeatureUrl: null,
        myLocationControlTitle: "Use my location",
        drawOptions: DEFAULT_DRAW_OPTIONS,
        editOptions: DEFAULT_EDIT_DRAW_OPTIONS,
        sleep: true,
        sleepTime: 750,
        wakeTime: 750,
        sleepNote: false,
        hoverToWake: true,
        repairGeometry: false,
        trackWindowHeight: false,
        minMapHeight: 250,
        autoZIndex: true,
        preserveZIndex: false,
        addGeometryFromLocalFile: false,
        simplifyImportedShapes: false,
        simplifyOptions: DEFAULT_SIMPLIFICATION_OPTIONS,
        flattenMultiGeometries: false,
        style: DEFAULT_SHAPE_OPTIONS,
        allowSelfIntersection: false,
        invalidStyle: {
            color: '#f00',
            fillOpacity: 0.2,
            weight: 3
        },
        validateImportedShapes: null,
        addAllFeaturesFromFile: true,
        tooltipOptions: DEFAULT_TOOLTIP_OPTIONS,
        assignNameEnabled: true
    };

    /**
     * Supported Layer options.
     *
     * The following configuration options are available:
     * <ul>
     *     <li><code>markerWithMouseOver</code> - show a marker at the center of the layer, and hide the layer outline until the mouse is moved over the marker. Default: false</li>
     *     <li><code>markerLocation</code> - used with 'markerWithMouseOver' to specify the position of the marker - if not provided, the center of the layer's bounds will be used. Only works with a single feature.</li>
     *     <li><code>popup</code> - text or HTML to display when the layer (or the placeholder marker if markerWithMouseOver = true) is clicked.</li>
     * </ul>
     *
     * @memberOf ALA.Map
     * @var
     */
    var LAYER_OPTIONS = {
        markerWithMouseOver: false,
        markerLocation: undefined,
        popup: undefined
    };

    /**
     * Default options for clustered point markers.
     *
     * See http://leafletjs.com/reference.html#path-options for the options: this object overrides the standard Leaflet
     * options with our default values, where they are different.
     *
     * @memberOf ALA.Map
     * @var
     */
    var DEFAULT_POINT_MARKER_OPTIONS = {};

    if (!id) {
        console.error("[ALA-Map] You must define a unique id for your map.")
    }

    if (_.isUndefined(options)) {
        options = {};
    }
    populateDefaultOptions(options);

    var mapImpl = null;
    var fitToBoundsOfLayer = null;
    var drawControl = null;
    var drawnItems = DEFAULT_EDIT_DRAW_OPTIONS.featureGroup = new L.FeatureGroup();
    var markers = [];
    var editModeSnapshotGeoJSON = null;
    var snapshotMode = null;
    var suppressEditModeNotify = false;
    var subscribers = [];
    var fitToBoundsToggle = options.zoomToObject;
    var layerControl = null;
    var layerCreatedByGeoJSON = null;
    var repairGeometryControlInitialised = false;

    /* Keep track of all available overlay layers. */
    var overlayLayersAvailable = [];

    /* Keep track of the selected overlay layers.  */
    var overlayLayersSelected = [];

    /**
     * Destroy the map and clear all related event listeners
     *
     * @memberOf ALA.Map
     * @function destroy
     */
    self.destroy = function () {
        mapImpl.remove();
        fitToBoundsOfLayer = null;
        drawControl = null;
        drawnItems = null;
        editModeSnapshotGeoJSON = null;
        snapshotMode = null;
        suppressEditModeNotify = false;
        markers = [];
        subscribers = [];
    };

    /**
     * Subscribe to all update events on the map.
     *
     * To listen for specific events, use {@link ALA.Map#registerListener} instead.
     *
     * @memberOf ALA.Map
     * @function subscribe
     * @param callback {function} the callback function to be invoked when the map is updated
     * @returns {Object} An object with a 'cancel' method that you can use remove this subscription.
     */
    self.subscribe = function (callback) {
        subscribers.push(callback);
        return {
            cancel: function() {
                self.unsubscribe(callback);
            }
        }
    };

    /**
     * Stop listening to map update events.
     *
     * @memberOf ALA.Map
     * @function unsubscribe
     * @param callback {function} the callback function used to subscribe to events
     */
    self.unsubscribe = function (callback) {
        var index = subscribers.indexOf(callback);
        if (index != -1) {
            subscribers.splice(index,1);
        }
    };

    /**
     * Notify all subscribers of an update to the map
     *
     * @memberOf ALA.Map
     * @function notifyAll
     */
    self.notifyAll = function () {
        subscribers.forEach(function (sub) {
            sub();
        });
    };

    /**
     * Adds a listener for the specified event
     *
     * @memberOf ALA.Map
     * @function registerListener
     * @param eventName {String} the Leaflet event to listen to. Mandatory.
     * @param callback {function} The function to invoke when the event occurs. Mandatory.
     */
    self.registerListener = function (eventName, callback) {
        if (!eventName || !callback) {
            console.error("[ALA-Map] You must specify the eventName and callback when registering a listener");
        }

        mapImpl.on(eventName, callback);
    };

    /**
     * Removes a listener for the specified event. Leaflet identifies listeners by references, so the original
     * callback needs to be provided in order to find the listener to remove.
     *
     * @memberOf ALA.Map
     * @function removeListener
     * @param eventName {String} the Leaflet event being listened to. Mandatory.
     * @param callback {function} The function to invoke when the event occurs. Mandatory.
     */
    self.removeListener = function (eventName, callback) {
        mapImpl.off(eventName, callback)
    };

    /**
     * Set style on each drawn layer
     * @param style
     * @returns {null}
     */
    self.setStyle = function (style) {
        options.style = _.extend({}, DEFAULT_SHAPE_OPTIONS, style);

        drawnItems.eachLayer(function (layer) {
            if (layer.setStyle)
                layer.setStyle(options.style);
        });

        return options.style;
    };

    /**
     * Set the properties that will be removed from the GeoJSON when clearProperties is called.
     * This is useful when reusing GeoJSON for another purpose.
     * @param propertiesToRemove
     */
    self.setPropertiesToRemove = function (propertiesToRemove) {
        if (Array.isArray(propertiesToRemove)) {
            PROPERTIES_TO_REMOVE = propertiesToRemove;
        }
    }

    /**
     * Get the properties that will be removed from the GeoJSON when clearProperties is called.
     * @returns {string[]}
     */
    self.getPropertiesToRemove = function (){
        return PROPERTIES_TO_REMOVE
    }

    /**
     * Retrieves the standard GeoJSON representation of all features that have been drawn on the map.
     *
     * Note that Circle objects are not supported by GeoJSON. Therefore, they are represented as Points in the resulting
     * geometry. A workaround has been added to include 'point_type' = 'circle' and 'radius' properties in the feature's
     * property object (this is still valid GeoJSON).
     *
     * @memberOf ALA.Map
     * @function getGeoJSON
     * @param precision {Number} Optional. The number of decimal places to use for coordinates in the GeoJSON output. Default: 8
     * @return {GeoJSON} Standard GeoJSON representation of the map's drawn features
     */
    self.getGeoJSON = function (precision) {
        precision = typeof precision === "undefined" ? 8 : precision;
        return drawnItems.toGeoJSON(precision);
    };

    /**
     * Filter out polygons and lines that are self intersecting.
     * @param featureCollection - GeoJSON FeatureCollection object
     * @returns {*|null}
     */
    self.filterOutSelfIntersectingFeatures = function (featureCollection) {
        if (!featureCollection || !featureCollection.features)
            return null;

        var featureGroup = L.geoJSON(featureCollection), layersToRemove = [];
        featureGroup.eachLayer(function (layer) {
            if(layer.pm && layer.pm.hasSelfIntersection && layer.pm.hasSelfIntersection()) {
                console.warn("[ALA-Map] Skipping layer with self-intersection (id): ", layer.id);
                layersToRemove.push(layer);
            }
        });

        layersToRemove.forEach(function (layer) {
            featureGroup.removeLayer(layer);
        });

        return featureGroup.toGeoJSON();
    }

    /**
     * Populate the map with the provided GeoJSON data.
     *
     * If a Point feature's properties object contains "point_type: 'Circle' and "radius: {m}", then the point will be
     * rendered as a circle.
     *
     * If the properties object of a feature includes a 'pid', then a new WMS layer will be added to the map instead of
     * a polygon layer.
     *
     * See {@link LAYER_OPTIONS} for details of supported options.
     *
     * Will notify all subscribers.
     *
     * @memberOf ALA.Map
     * @function setGeoJSON
     * @param geoJSON {GeoJSON} Standard GeoJSON metadata for map features. This can be a JSON string, or a GeoJSON object.
     * @param layerOptions {Object} Configuration options for the layer. See {@link LAYER_OPTIONS} for details of supported options. Optional.
     */
    self.setGeoJSON = function (geoJSON, layerOptions) {
        if (typeof geoJSON === 'string') {
            geoJSON = JSON.parse(geoJSON);
        }

        if (options.singleDraw) {
            drawnItems.clearLayers();
        }

        if (options.markerOrShapeNotBoth) {
            clearMarkers();
        }

        layerOptions = layerOptions || {};
        layerOptions.style = layerOptions.style || options.style;
        var geoJSONLayer = L.geoJson(geoJSON, {
            pointToLayer: self.pointToLayerCircleSupport,
            onEachFeature: function (feature, layer) {
                onEachFeatureWithWMSLayerSupport(feature, layer, layerOptions);
            },
            style: function(geoJSON) {
                return getStyleForGeoJSON(geoJSON, layerOptions);
            }
        });


        if (options.zoomToObject) {
            self.fitBounds();
        }

        self.notifyAll();
        return geoJSONLayer;
    };


    /**
     * Remove the properties that are used internally by the map such as featureId, tempSiteId and siteId. This is useful
     * when reusing GeoJSON for another purpose.
     * @param geoJSON
     * @param propertiesToRemove {Array} Optional. The list of properties to remove. If not provided, the default list will be used.
     */
    self.clearProperties = function (geoJSON, propertiesToRemove) {
        propertiesToRemove = propertiesToRemove || PROPERTIES_TO_REMOVE;
        switch (geoJSON.type) {
            case "FeatureCollection":
                geoJSON.features.forEach(function (feature) {
                    self.clearProperties(feature, propertiesToRemove);
                });
                break;
        }

        if (geoJSON.properties) {
            propertiesToRemove.forEach(function (property) {
                delete geoJSON.properties[property];
            });
        }
    }

    /**
     * Retrieve the current value of the zoomToObject option.
     * @returns {boolean}
     */
    self.getZoomToObject = function () {
        return options.zoomToObject;
    }

    /**
     * Set the zoomToObject option. If true, the map will automatically fit to the bounds of a new object when added.
     * @param zoomToObject {boolean} true to enable, false to disable
     * @returns {boolean}
     */
    self.setZoomToObject = function (zoomToObject) {
        return options.zoomToObject = zoomToObject;
    }

    /**
     * Retrieve the unique id for this map
     *
     * @memberOf ALA.Map
     * @function getMapId
     * @returns {String} unique id of the map
     */
    self.getMapId = function () {
        return id;
    };

    /**
     * Retrieve the underlying map implementation
     *
     * @memberOf ALA.Map
     * @function getMapImpl
     * @returns {Object} Leaflet Map object
     */
    self.getMapImpl = function () {
        return mapImpl;
    };

    /**
     * Removes all custom layers, reverts to the initial base layer, resets the zoom level to the default and re-centres
     * the map.
     *
     * If {@link fitToBoundsOf} has been called previously, then resetMap will fit the map to the previously supplied
     * bounds. To reset to the default map centre & zoom, call {@link clearBoundLimits} before resetMap.
     *
     * Will notify all subscribers.
     *
     * @memberOf ALA.Map
     * @function resetMap
     */
    self.resetMap = function () {
        drawnItems.clearLayers();
        markers = [];

        if (!_.isUndefined(fitToBoundsOfLayer) && fitToBoundsOfLayer != null) {
            self.fitToBoundsOf(fitToBoundsOfLayer);
        } else {
            mapImpl.setZoom(DEFAULT_ZOOM, {animate: ANIMATE});
            mapImpl.panTo(self.DEFAULT_CENTRE, {animate: ANIMATE});
        }

        self.notifyAll();
    };

    /**
     * Remove all drawn layers from the map. This does not remove markers: see {@link self#clearMarkers}.
     *
     * Will notify all subscribers.
     *
     * @memberOf ALA.Map
     * @function clearLayers
     */
    self.clearLayers = function () {
        drawnItems.eachLayer(function (layer) {
            if (markers.indexOf(layer) == -1) {
                drawnItems.removeLayer(layer);
            }
        });

        self.fitBounds();

        self.notifyAll();
    };

    /**
     * Removes the specified layer from the map.
     *
     * @memberOf ALA.Map
     * @function removeLayer
     * @param layer {Object} the Leaflet Layer object to remove
     */
    self.removeLayer = function (layer) {
        drawnItems.removeLayer(layer);
        if (options.zoomToObject) {
            self.fitBounds();
        }

        self.notifyAll();
    };

    /**
     * Remove all markers from the map. This does not remove other layers or shapes: see {@link self#clearLayers}.
     *
     * Will notify all subscribers.
     *
     * @memberOf ALA.Map
     * @function clearMarkers
     */
    self.clearMarkers = function () {
        clearMarkers();

        self.notifyAll();
    };

    /**
     * Get the lat/lng coordinates of the centre of the map view
     *
     * @memberOf ALA.Map
     * @function getCentre
     * @returns {Object} lat/lng object
     */
    self.getCentre = function () {
        var centre = mapImpl.getCenter();
        return {lat: centre.lat, lng: centre.lng};
    };

    /**
     * Adds a marker at the specified point.
     *
     * Will notify all subscribers.
     *
     * @memberOf ALA.Map
     * @function addMarker
     * @param lat {Number} Latitude for the marker. Mandatory.
     * @param lng {Number} Longitude for the marker. Mandatory.
     * @param popup {String} Text or HTML to display in a popup when the marker is clicked. Optional.
     * @param markerOptions {Object} Object containing configuration items to override the defaults. Optional,
     * @returns {L.Marker} The L.marker object
     */
    self.addMarker = function (lat, lng, popup, markerOptions) {
        if (_.isUndefined(markerOptions)) {
            markerOptions = {};
        }
        markerOptions.draggable = options.draggableMarkers;

        var marker = L.marker([lat, lng], markerOptions);

        addMarker(marker, true);

        if (popup) {
            marker.bindPopup(popup);
        }

        return marker;
    };

    /**
     * Adds a layer of clustered L.circleMarker to the map. Clustered points are treated the same as other layers/shapes:
     * i.e. they are NOT considered to be 'markers' like those added with the {@link #addMarker} function.
     *
     * See http://leafletjs.com/reference.html#path-options for the possible options.
     *
     * Each point object in the points array must have the following structure:
     * <ul>
     *     <li><code>lat</code> - the latitude for the point. Mandatory.</li>
     *     <li><code>lng</code> - the longitude for the point. Mandatory.</li>
     *     <li><code>popup</code> - Text or HTML to be used as the popup when the marker is clicked. Optional.</li>
     *     <li><code>options</code> - options object to override specified options for the individual point. Optional.</li>
     * </ul>
     *
     * Will notify all subscribers.
     *
     * @memberOf ALA.Map
     * @function addClusteredPoints
     * @param points {Array} Mandatory array of objects with mandatory properties 'lat' and 'lng', and optionally an 'options' object.
     * @param pointOptions {Object} Optional object containing configuration options to be applied to ALL points.
     */
    self.addClusteredPoints = function (points, pointOptions) {
        self.startLoading();

        if (options.singleDraw) {
            drawnItems.clearLayers();
        }
        if (options.markerOrShapeNotBoth) {
            clearMarkers();
        }

        var groupOptions = {
            chunkedLoading: true
        };
        var cluster = L.markerClusterGroup(groupOptions);

        _.defaults(pointOptions, DEFAULT_POINT_MARKER_OPTIONS);

        var layers = [];
        points.forEach(function (point) {
            var newPointOptions = _.clone(pointOptions);
            if (point.options) {
                _.defaults(newPointOptions, point.options);
            }

            var layer = L.circleMarker(new L.LatLng(point.lat, point.lng), newPointOptions);
            if (point.popup) {
                layer.bindPopup(point.popup);
            }

            layers.push(layer);
        });

        cluster.addLayers(layers);

        addLayer(cluster, true);
    };

    /**
     * Adds a layer of points or icons to map. Icons gives the flexibility of adding shape to map.
     *
     * Each point object in the points array must have the following structure:
     * <ul>
     *     <li><code>lat</code> - the latitude for the point. Mandatory.</li>
     *     <li><code>lng</code> - the longitude for the point. Mandatory.</li>
     *     <li><code>type</code> - supported values 'point' or 'icon'. point draws a circle and icon renders the provided image. Default 'point'. </li>
     *     <li><code>popup</code> - Text or HTML to be used as the popup when the marker is clicked. Optional.</li>
     *     <li><code>options</code> - options object to override specified options for the individual point. Optional.</li>
     * </ul>
     *
     * Will notify all subscribers.
     *
     * @memberOf ALA.Map
     * @function addPointsOrIcons
     * @param points {Array} Mandatory array of objects with mandatory properties 'lat' and 'lng', and optionally an 'options' object.
     * @param pointOptions {Object} Optional object containing configuration options to be applied to ALL points.
     * @param iconUrl {String} Optional image URL
     * @param iconOptions {Object} Optional object describing the icon metadata like size, anchor point, popup location.
     */
    self.addPointsOrIcons = function (points, pointOptions, iconUrl, iconOptions) {
        self.startLoading();

        if (options.singleDraw) {
            drawnItems.clearLayers();
        }
        if (options.markerOrShapeNotBoth) {
            clearMarkers();
        }

        _.defaults(pointOptions, DEFAULT_POINT_MARKER_OPTIONS);

        var icon = ALA.MapUtils.createIcon(iconUrl, iconOptions);
        points.forEach(function (point) {
            var newPointOptions = _.clone(pointOptions);
            if (point.options) {
                _.defaults(newPointOptions, point.options);
            }

            var layer;
            switch (point.type){
                case 'icon':
                    newPointOptions.icon = icon;
                    layer = L.marker([point.lat, point.lng], newPointOptions);
                    break;
                case 'circle':
                default:
                    layer = L.circleMarker(new L.LatLng(point.lat, point.lng), newPointOptions);
                    break;
            }

            if (point.popup) {
                layer.bindPopup(point.popup);
            }

            drawnItems.addLayer(layer)
        });
    };

    /**
     * Adds a marker at the user's current location.
     * Will notify all subscribers.
     *
     * Fire a 'SearchEventFired' for site creation
     * @memberOf ALA.Map
     * @function markMyLocation
     */
    self.markMyLocation = function () {
        self.startLoading();

        mapImpl.locate({setView: true, enableHighAccuracy: true});
        mapImpl.on("locationfound", function (locationEvent) {
            self.addMarker(locationEvent.latlng.lat, locationEvent.latlng.lng, null);
            mapImpl.off("locationfound", arguments.callee);
            mapImpl.fire("searchEventFired");
            self.finishLoading();
        });

        mapImpl.on("locationerror", function (event) {
            mapImpl.off("locationerror", arguments.callee);
            console.log("[ALA-Map] location lookup failed - " + event.message);
            console.log("[ALA-Map] location lookup error code - " + event.code);
            alert("Location lookup failed for the following reason - " + event.message);
            self.finishLoading();
        });
    };

    /**
     * Repairs invalid geometry on the map.
     */
    self.repairGeometry = function () {
        try {
            var geoJSON = self.getGeoJSON(8),
                repairedGeoJSON = ALA.MapUtils.repairGeoJSON(geoJSON);

            if (ALA.MapUtils.validateGeoJSON(repairedGeoJSON)) {
                self.clearLayers()
                self.setGeoJSON(repairedGeoJSON);
                self.fitBounds();
            }
            else
                alert("Attempt to repair geometry failed. Please use external GIS software to fix it.");
        }
        catch (e) {
            alert("Failed to repair geometry - " + e.message + ". Please use external GIS software to fix it.");
        }
    };

    /**
     * Add a new layer to the map.
     *
     * Will notify all subscribers.
     *
     * @memberOf ALA.Map
     * @function addLayer
     * @param {Object} layer The Leaflet ILayer to add
     * @param layerOptions {Object} Configuration options for the layer. See {@link LAYER_OPTIONS} for details of supported options. Optional.
     */
    self.addLayer = function (layer, layerOptions) {
        if (options.singleDraw) {
            drawnItems.clearLayers();
        }
        if (options.markerOrShapeNotBoth) {
            clearMarkers();
        }

        addLayer(layer, true);

        applyLayerOptions(layer, layerOptions);
    };

    /**
     * Utility method to add a WMS layer to the map.
     *
     * Triggers events pm:drawstart and pm:create, and will notify all subscribers
     *
     * @memberOf ALA.Map
     * @function addWmsLayer
     * @param pid {String} the PID of the region to be displayed in the WMS layer - set as undefined if you do not need to use an existing region.
     * @param layerOptions {Object} Configuration options for the layer. If pid is undefined, then the layerOptions object must contain the required WMS configuration parameters. See {@link LAYER_OPTIONS} for details of additional supported options. Optional.
     * @returns {L.TileLayer.SmartWMS} the L.TileLayer.WMS object
     */
    self.addWmsLayer = function (pid, layerOptions) {
        self.startLoading();

        var layer = createWmsLayer(pid, layerOptions);

        if (options.singleDraw) {
            drawnItems.clearLayers();
        }
        if (options.markerOrShapeNotBoth) {
            clearMarkers();
        }

        addLayer(layer, false);
        layer.bringToFront(); // make sure the new layer sits on top of the other tile layers (like the base layer)

        applyLayerOptions(layer, layerOptions);

        return layer;
    };

    /**
     * Add a layer to the map as an overlay layer.
     *
     * @memberOf ALA.Map
     * @function addOverlayLayer
     * @param {L.Class} layer The tile layer or other type of layer to add as an overlay layer.
     * @param {string} name The name text to show for this layer.
     * @param {boolean} isSelected Whether the added overlay layer should start selected, and therefore visible, or not.
     */
    self.addOverlayLayer = function (layer, name, isSelected) {
        overlayLayerAdd(layer, name, isSelected);
    };

    /**
     * Remove an overlay layer from the layers control.
     * @param {L.Class} layer The layer to remove.
     */
    self.removeOverlayLayer = function(layer) {
        overlayLayerRemove(layer);
    };

    /**
     * Get the overlay layers.
     *
     * @memberOf ALA.Map
     * @function getOverlayLayers
     * @param {string} filter Which layers to include: 'all': all layers; 'selected': only selected layers. Default 'all'.
     * @return {array} selected or all overlay layers, depending on the filter parameter.
     */
    self.getOverlayLayers = function (filter) {
        filter = filter || 'all';
        switch (filter) {
            case 'selected':
                return overlayLayersSelected;
            case 'all':
            default:
                return overlayLayersAvailable;
        }
    };

    /**
     * Get the most recently selected overlay layer.
     *
     * @memberOf ALA.Map
     * @function getTopSelectedOverlayLayer
     * @return {null|L.Class} The most recently selected layer or null if no layers are selected.
     */
    self.getTopSelectedOverlayLayer = function () {
        if (overlayLayersSelected.length > 0) {
            return overlayLayersSelected[overlayLayersSelected.length - 1];
        }
        return null;
    };

    /**
     * Retrieve the current bounds for the map, if possible.
     *
     * @memberOf ALA.Map
     * @function getBounds
     * @returns {Object} Leaflet Bounds object, or null if the bounds cannot be determined
     */
    self.getBounds = function () {
        var bounds = null;

        if (self.countFeatures() > 0) {
            var hasGetBounds = true;

            drawnItems.eachLayer(function (layer) {
                hasGetBounds |= _.isUndefined(layer.getBounds);
            });

            if (hasGetBounds) {
                bounds = drawnItems.getBounds();
            }
        }

        return bounds;
    };

    /**
     * Zoom to the specified level and centre the map at the specified coordinates
     *
     * @memberOf ALA.Map
     * @function zoom
     * @param {Number} zoom The zoom level
     * @param {Object} centre The coordinates to centre the map on. Must be an object with 'lat' and 'lng' attributes. Defaults to the map's default centre if not provided.
     */
    self.zoom = function (zoom, centre) {
        mapImpl.setZoom(zoom, {animate: ANIMATE});
        mapImpl.panTo(centre || self.DEFAULT_CENTRE, {animate: ANIMATE});
    };

    /**
     * Zoom and centre the map to fit the bounds of the current feature(s). If there are no features, then the map will
     * be set to the default zoom and centre.
     *
     * @memberOf ALA.Map
     * @function fitBounds
     */
    self.fitBounds = function () {
        self.startLoading();
        if (self.countFeatures() > 0) {
            var hasGetBounds = true;

            drawnItems.eachLayer(function (layer) {
                hasGetBounds |= _.isUndefined(layer.getBounds);
            });

            if (hasGetBounds) {
                mapImpl.fitBounds(drawnItems.getBounds(), {maxZoom: options.maxAutoZoom, animate: ANIMATE});
            } else {
                // cannot determine the bounds from the layers, set the map centre and zoom level to the defaults
                mapImpl.setZoom(DEFAULT_ZOOM, {animate: ANIMATE});
                mapImpl.panTo(self.DEFAULT_CENTRE, {animate: ANIMATE});
            }
        } else {
            mapImpl.setZoom(DEFAULT_ZOOM, {animate: ANIMATE});
            mapImpl.panTo(self.DEFAULT_CENTRE, {animate: ANIMATE});
        }
        self.finishLoading();
    };

    /**
     * Zoom and centre the map to fit the bounds of the provided GeoJSON object, but do NOT draw the object.
     *
     * Subsequent calls to Reset Map will automatically fit the map to the bounds of this object.
     *
     * The difference between this and {@link setMaxBounds} is that setMaxBounds will prevent the user from panning
     * outside the provided bounds, whereas this method will allow that.
     *
     * @memberOf ALA.Map
     * @function fitToBoundsOf
     * @param {Object} geoJSON Valid GeoJSON object to fit the map to
     */
    self.fitToBoundsOf = function (geoJSON) {
        if (typeof geoJSON === 'string') {
            geoJSON = JSON.parse(geoJSON);
        }

        fitToBoundsOfLayer = geoJSON;

        var geoJsonLayer = new L.FeatureGroup();

        L.geoJson(geoJSON, {
            pointToLayer: self.pointToLayerCircleSupport,
            onEachFeature: function (feature, layer) {
                if (feature.properties && feature.properties.pid) {
                    var wmsOptions = {
                        pid: feature.properties.pid,
                        viewparams: "s:" + feature.properties.pid,
                        wmsFeatureUrl: options.wmsFeatureUrl + feature.properties.pid,
                        callback: function () {
                            if (geoJsonLayer.getBounds && !_.isUndefined(geoJsonLayer.getBounds())) {
                                mapImpl.fitBounds(geoJsonLayer.getBounds(), {maxZoom: options.maxAutoZoom, animate: ANIMATE});
                            }
                        }
                    };
                    _.defaults(wmsOptions, DEFAULT_WMS_PROPERTIES);
                    layer = L.tileLayer.smartWms(options.wmsLayerUrl, wmsOptions);
                    layer.retrieveLayer();
                }

                geoJsonLayer.addLayer(layer);
            }
        });

        // WMS layers may not have the bounds, or the fully populated bounds, until the layer is retrieved from the server.
        // There is a callback above which fits the bounds for WMS layers after they are populated.
        if (geoJsonLayer.getBounds && !_.isUndefined(geoJsonLayer.getBounds()) && !_.isUndefined(geoJsonLayer.getBounds().getNorthEast())) {
            mapImpl.fitBounds(geoJsonLayer.getBounds(), {maxZoom: options.maxAutoZoom, animate: ANIMATE});
        }
    };

    /**
     * Zoom and centre the map to fit the provided bounds, and prevent the user from moving outside that boundary.
     *
     * Subsequent calls to Reset Map will automatically fit the map to the bounds of this object.
     *
     * The difference between this and {@link fitToBoundsOf} is that fitToBoundsOf will allow the user to pan outside
     * the provided bounds, whereas this method will not.
     *
     * @memberOf ALA.Map
     * @function setMaxBounds
     * @param {LatLngBounds} latLngBounds The Leaflet LatLngBounds object to restrict the map to
     */
    self.setMaxBounds = function (latLngBounds) {
        mapImpl.setMaxBounds(latLngBounds);
    };

    /**
     * Clears any limits on the map bounds. This will remove the max bounds (from {@link setMaxBounds}) and the display
     * bounds (from {@link fitToBoundsOf}) if they exist. The map will be reset to the bounds of the current content
     * (as per {@link fitBounds}).
     *
     * @memberOf ALA.Map
     * @function clearBoundLimits
     */
    self.clearBoundLimits = function () {
        if (!_.isUndefined(fitToBoundsOfLayer) && fitToBoundsOfLayer != null) {
            fitToBoundsOfLayer = null;
        }

        self.fitBounds();
    };

    /**
     * Invalidates the size of the map to trigger a re-draw, then fits the viewport to the current bounds.
     *
     * @memberOf ALA.Map
     * @function redraw
     */
    self.redraw = function () {
        mapImpl.invalidateSize();

        self.fitBounds();
    };

    /**
     * Adds a control widget to the map
     *
     * @memberOf ALA.Map
     * @function addControl
     * @param {L.Control} control The Leaflet Control to add
     */
    self.addControl = function (control) {
        mapImpl.addControl(control);
    };

    /**
     * Adds a button to the map..
     *
     * E.g.
     * <code>
     *     addButton('fa fa-map-marker', function (button, map) { ... }
     * </code>
     *
     * @memberOf ALA.Map
     * @function addButton
     * @param {String} style The CSS style, or a HTML string with a span or image etc, for the button
     * @param {function} closure A function pointer for the function to be invoked. The first parameter of the function will be the
     * leaflet button. The second parameter will be the leaflet map. I.e.
     * @param {String} position Leaflet Position value. Defaults to 'topleft'
     */
    self.addButton = function (style, closure, position) {
        var button = L.easyButton(style, closure).addTo(mapImpl);
        if (!_.isUndefined(position)) {
            button.setPosition(position);
        }
    };

    /**
     * Retrieve all leaflet markers on the map
     *
     * @memberOf ALA.Map
     * @function getAllMarkers
     * @returns {Array} of all L.Markers on the map
     */
    self.getAllMarkers = function () {
        return _.clone(markers);
    };

    /**
     * Retrieve an array of objects of format [lat: x, lng: y] containing the coordinates of all markers on the map
     *
     * @memberOf ALA.Map
     * @function getMarkerLocations
     * @returns {Array} [lat: x, lng: y] of all markers
     */
    self.getMarkerLocations = function () {
        var locations = [];

        markers.forEach(function (marker) {
            locations.push({lat: marker.getLatLng().lat, lng: marker.getLatLng().lng});
        });

        return locations;
    };

    /**
     * Retrieve a count of all features (shapes, layers, markers, etc) on the map
     *
     * @memberOf ALA.Map
     * @function countFeatures
     * @return {Integer} count of all features (shapes, layers, markers, etc) on the map
     */
    self.countFeatures = function () {
        var count = 0;
        drawnItems && drawnItems.eachLayer(function () {
            count++;
        });

        return count;
    };

    /**
     * Display a loading spinner on the map.
     *
     * Note: This is done automatically for any direct changes on the map.
     *
     * @memberOf ALA.Map
     * @function startLoading
     */
    self.startLoading = function () {
        mapImpl.fire("dataloading");
    };

    /**
     * Stop the loading spinner on the map.
     *
     * Note: This is done automatically for any direct changes on the map.
     *
     * @memberOf ALA.Map
     * @function finishLoading
     */
    self.finishLoading = function () {
        mapImpl.fire("dataload");
    };

    /**
     * Toggle the view between fitting the bounds of the data and the initial centre and zoom
     *
     * @memberOf ALA.Map
     * @function toggleFitBounds
     */
    self.toggleFitBounds = function () {
        fitToBoundsToggle = !fitToBoundsToggle;
        var button = $(".ala-map-fit-bounds");
        if (fitToBoundsToggle) {
            self.fitBounds();
            button.removeClass("fa-search-plus");
            button.addClass("fa-search-minus");
        } else {
            self.zoom(options.zoom, options.centre);
            button.removeClass("fa-search-minus");
            button.addClass("fa-search-plus");
        }
    };

    /**
     * Add a layer selection control to the map. If options#defaultLayersControl = false, then this function can be used
     * to place the layers control in a position other than the default (top right).
     *
     * If the layer control has already been added, then the baselayers and overlays will be added to the existing control.
     * The controlOptions will be ignored.
     *
     * See http://leafletjs.com/reference.html#control-layers for details.
     *
     * @memberOf ALA.Map
     * @function addLayersControl
     * @param {Object} baseLayers Collection of base layers with names to add to the control
     * @param {Object} overlays Collection of overlay layers with names to add to the control
     * @param {Object} controlOptions config options, including overlayLayersSelectedByDefault: List of String
     * @return {L.Control.Layers} added layer control
     */
    self.addLayersControl = function (baseLayers, overlays, controlOptions) {
        // get overlay layers to select by default
        var overlayLayersSelectedByDefault = [];
        if (controlOptions && controlOptions.overlayLayersSelectedByDefault) {
            overlayLayersSelectedByDefault = controlOptions.overlayLayersSelectedByDefault;
            delete controlOptions.overlayLayersSelectedByDefault;
        }

        var baseLayersToAdd = baseLayers || options.otherLayers || {};
        var overlayLayersToAdd = overlays || {};

        var baseLayerCount = Object.keys(baseLayersToAdd).length;
        var overlayLayerCount = Object.keys(overlayLayersToAdd).length;

        // create control with layers or update layers
        if (layerControl) {
            if (baseLayers) {
                for (var baseLayerName in baseLayers) {
                    layerControl.addBaseLayer(baseLayers[baseLayerName], baseLayerName);
                }
            }

            if (overlays) {
                for (var existingControlOverlayName in overlays) {
                    var existingControlOverlayLayer = overlays[existingControlOverlayName];
                    var existingControlOverlaySelected = overlayLayersSelectedByDefault
                        .indexOf(existingControlOverlayName) > -1;
                    overlayLayerAdd(
                        existingControlOverlayLayer,
                        existingControlOverlayName,
                        existingControlOverlaySelected);
                }
            }

            console.log("[ALA-Map] Updated layer control to add " + baseLayerCount + " base layers and " + overlayLayerCount + " overlay layers.");

        } else {
            _.defaults(controlOptions, DEFAULT_LAYER_CONTROL_OPTIONS);
            layerControl = L.control.layers(baseLayersToAdd, overlayLayersToAdd, controlOptions);
            layerControl.addTo(mapImpl);

            // always display the loading indicator below the layer control
            addLoadingControl();

            // add the overlays to the list of overlays
            for (var newControlOverlayName in overlays) {
                var newControlOverlayLayer = overlays[newControlOverlayName];
                var newControlOverlaySelected = overlayLayersSelectedByDefault.indexOf(newControlOverlayName) > -1;
                overlayLayerAdd(
                    newControlOverlayLayer,
                    newControlOverlayName,
                    newControlOverlaySelected);
            }

            console.log("[ALA-Map] Created layer control with " + baseLayerCount + " base layers and " + overlayLayerCount + " overlay layers.");
        }

        if (options.addLayersControlHeading)
            addBaseLayerAndOverlayHeading('#' + id);

        return layerControl;
    };

    /**
     * Highlight all features on the map with a property matching the provided name and value.
     * @param propertyName - feature property name to match
     * @param propertyValue - feature property value to match
     */
    self.highlightFeaturesByProperty = function(propertyName, propertyValue) {
        self.unHighlightAllFeatures();

        var layers = self.findLayersByProperty(propertyName, propertyValue);
        layers.forEach(function(layer) {
            self.highlightLayer(layer);
        });
    };

    self.findLayersByProperty = function(propertyName, propertyValue) {
        var layers = [];
        drawnItems.eachLayer(function (layer) {
            if (layer.feature && layer.feature.properties && layer.feature.properties[propertyName] === propertyValue) {
                layers.push(layer);
            }
        });

        return layers;
    };

    /**
     * Remove highlight from all features on the map with a property matching the provided name and value.
     * @param propertyName - feature property name to match
     * @param propertyValue - feature property value to match
     */
    self.unHighlightFeaturesByProperty = function(propertyName, propertyValue) {
        var layers = self.findLayersByProperty(propertyName, propertyValue);
        layers.forEach(function(layer) {
            self.unHighlightLayer(layer);
        });
    };

    /**
     * Remove highlight from all features on the map.
     */
    self.unHighlightAllFeatures = function() {
        drawnItems.eachLayer(function (layer) {
            self.unHighlightLayer(layer);
        });
    };

    /**
     * Removes highlight of the provided layer on the map. For shapes, this is done by reducing the stroke weight and fill opacity.
     * For markers, this is done by reducing the icon size.
     * @param layer
     */
    self.unHighlightLayer = function (layer) {
        if (!layer) {
            return;
        }

        var options = layer._originalOptions;
        if (layer.setStyle) {
            if (options && layer.setStyle) {
                var style = {
                    weight: options.weight,
                    fillOpacity: DEFAULT_OPACITY,
                    color: options.color
                };
                layer.setStyle(style);
            }
        }
        else if (layer.getIcon) {
            increaseOrDecreaseIconSize(layer, 1);
        }
        else if (layer.setOpacity) {
            if (layer._originalOptions && typeof layer._originalOptions.opacity !== "undefined") {
                layer.setOpacity(layer._originalOptions.opacity);
            }
        }
    };

    /**
     * Highlight the provided layer on the map. For shapes, this is done by increasing the stroke weight and fill opacity.
     * For markers, this is done by increasing the icon size.
     * @param layer
     */
    self.highlightLayer = function (layer) {
        if (!layer) {
            return;
        }

        if (layer.setStyle) {
            if (!layer._originalOptions) {
                // Adding explicit option lookup to copy inherited default value.
                // Previous use of JSON stringify/parse was not copying inherited default values.
                layer._originalOptions = {
                    weight: layer.options.weight,
                    fillOpacity: layer.options.fillOpacity,
                    color: layer.options.color
                };
            }

            var options = layer._originalOptions;
            if (!options) {
                return;  // TODO Known shapes don't have options
            }

            var style = {
                weight: options.weight * 3,
                fillOpacity: 1,
                color: options.color
            };

            layer.setStyle(style);
            if (layer.bringToFront) {
                layer.bringToFront();
            }
        }
        else if (layer.getIcon) {
            increaseOrDecreaseIconSize(layer, 1.5);
        }
        else if (layer.setOpacity) {
            if (!layer._originalOptions) {
                layer._originalOptions = {
                    opacity: layer.options.opacity
                };
            }
            layer.setOpacity(1);
        }
    };

    // Render any GeoJSON feature where the geometry type = Point but the properties contains point_type = 'Circle'
    // as a circle instead of a point. This is because GeoJSON does not support Circle types.
    self.pointToLayerCircleSupport = function (feature, latlng) {
        var marker, properties = feature.properties || {};
        switch (properties.point_type) {
            case ALA.MapConstants.DRAW_TYPE.CIRCLE_TYPE:
                if (properties.circleOptions)
                    return L.circle(latlng, properties.radius, properties.circleOptions);
                else
                    return L.circle(latlng, properties.radius, {});
            case ALA.MapConstants.DRAW_TYPE.CIRCLE_MARKER_TYPE:
                if (properties.circleMarkerOptions)
                    marker =  L.circleMarker(latlng, properties.circleMarkerOptions);
                else
                    marker = L.circleMarker(latlng, {});

                if (options.draggableMarkers)
                    marker.on("dragend", self.notifyAll);

                markers.push(marker);
                return marker;
            case ALA.MapConstants.DRAW_TYPE.MARKER_TYPE:
            default:
                marker = L.marker(latlng, {draggable: options.draggableMarkers});
                if (options.draggableMarkers)
                    marker.on("dragend", self.notifyAll);

                markers.push(marker);
                return marker;
        }
    }

    /**
     * Assign a unique featureId property to the feature and layer if it does not already exist.
     * @param layer
     * @param feature
     * @param force - if true, will assign a new featureId even if one already exists
     */
    self.assignFeatureId = function (layer, feature, force) {
        if (typeof UUID === "undefined") {
            console.error("[ALA-Map] UUID library is not included, cannot assign featureId to layer. Please include a UUID library.");
            return;
        }

        force = force || false;
        feature = feature || {};
        var currentFeatureId = feature.properties && feature.properties.featureId,
            takenFeatureIds = self.getDrawnItemsFeatureIds();

        if (!!currentFeatureId && takenFeatureIds[currentFeatureId]) {
            force = true;  // force a new featureId if the current one is already taken
        }
        // Only return if featureId is present and force is false.
        // If force is true, we will assign a new featureId regardless of whether one already exists.
        if (!!currentFeatureId && !force) {
            return;
        }

        var featureId = UUID.generate();
        feature.properties = feature.properties || {};
        feature.properties.featureId = featureId;
        if (layer) {
            layer.feature = layer.feature || {};
            layer.feature.type = layer.feature.type || "Feature";
            layer.feature.properties = layer.feature.properties || {};
            layer.feature.properties.featureId = featureId;
        }
    }

    /**
     * List all featureId of the geometries displayed on map.
     * @returns {{}}
     */
    self.getDrawnItemsFeatureIds = function () {
        var featureIds = {};
        drawnItems.eachLayer(function (layer) {
            if (layer.feature && layer.feature.properties && layer.feature.properties.featureId) {
                featureIds[layer.feature.properties.featureId] = true;
            }
        });
        return featureIds;
    }

    self.hideLayer = function (layer, style) {
        style = style || HIDDEN_LAYER;
        if (layer.setStyle) {
            layer.setStyle(style);
        } else if (layer.setOpacity) {
            layer.setOpacity(0);
        } else if (layer.options) {
            layer.options.opacity = 0;
        }
    }

    self.showLayer = function (layer, style) {
        var geoJSON = typeof layer.toGeoJSON === "function" ? layer.toGeoJSON() : null;
        if (geoJSON && !ALA.MapUtils.validateGeoJSON(geoJSON))
            style = Object.assign({}, options.invalidStyle);
        else
            style = style || VISIBLE_LAYER;
        if (layer.setStyle) {
            layer.setStyle(style);
        } else if (layer.setOpacity) {
            layer.setOpacity(DEFAULT_OPACITY);
        } else if (layer.options) {
            layer.options.opacity = DEFAULT_OPACITY;
            layer.options.weight = DEFAULT_LINE_WEIGHT;
        }

        if (layer.bringToFront) {
            layer.bringToFront();
        }
    }

    /**
     * Add a control that will fix invalid geometries currently displayed.
     */
    self.addRepairGeometryControl = function () {
        if (!repairGeometryControlInitialised) {
            if (!ALA.MapUtils.validateGeoJSON(self.getGeoJSON())) {
                self.addButton("<span class='ala-map-repair-geometry fa fa-magic' style='padding-top: 5px' title='Repair invalid geometry'></span>", self.repairGeometry, "topleft");
                repairGeometryControlInitialised = true;
            }
        }
    }

    // ----------------------
    // Private functions
    // ----------------------
    function getStyleForGeoJSON(geoJSON, layerOptions) {
        layerOptions = layerOptions || {};
        let style = geoJSON.properties && geoJSON.properties.style || layerOptions.style || options.style;
        if (ALA.MapUtils.validateGeoJSON(geoJSON))
            return typeof style === "function" ? style(geoJSON) : style;
        else
            return options.invalidStyle;
    }

    function increaseOrDecreaseIconSize (layer, factor) {
        var icon = layer.getIcon(),
            newIcon, options;
        if (!icon) {
            return;
        }

        if (!layer._originalOptions) {
            // Copy original options to the layer so that we can use the original options to create icon for highlighting and unHighlighting.
            if (icon.options && icon.options.iconSize && icon.options.iconAnchor) {
                layer._originalOptions = {};
                for (var key in icon.options) {
                    layer._originalOptions[key] = icon.options[key];
                }
            }
            else {
                return;
            }
        }

        options = Object.assign({}, layer._originalOptions);
        options.iconSize = [options.iconSize[0]*factor, options.iconSize[1]*factor];
        options.iconAnchor = [options.iconAnchor[0]*factor, options.iconAnchor[1]*factor];
        // create a new icon as default icon is shared across all markers, so we cannot modify the existing one
        if (icon instanceof L.DivIcon) {
            newIcon = L.divIcon(options)
        }
        else if (icon instanceof L.Icon.Default) {
            newIcon = new L.Icon.Default(options)
        }
        else {
            newIcon = L.icon(options);
        }

        layer.setIcon(newIcon);
    }

    // Main initialiser
    function initialiseMap() {
        var enableDrawing = options.drawControl;

        options.drawControl = false;

        mapImpl = L.map(id, options);

        mapImpl.addLayer(drawnItems);

        addCoordinates();

        L.Icon.imagePath = L.Icon.Default.imagePath = getLeafletImageLocation();

        mapImpl.addLayer(options.baseLayer);
        if (options.defaultLayersControl) {
            self.addLayersControl(options.otherLayers, options.overlays, {overlayLayersSelectedByDefault: options.overlayLayersSelectedByDefault, autoZIndex: options.autoZIndex});
        }


        if (options.showFitBoundsToggle) {
            var css = "ala-map-fit-bounds fa " + (options.zoomToObject ? "fa-search-minus" : "fa-search-plus");
            self.addButton("<span class='" + css + "' title='Toggle between the full map and the bounds of the data'></span>", self.toggleFitBounds, "topleft");
        }

        if (options.useMyLocation) {
            var title = options.myLocationControlTitle || "Use my location";
            self.addButton("<span class='ala-map-my-location fa fa-location-arrow' title='" + title + "'></span>", self.markMyLocation, "topleft");
        }

        if (options.allowSearchLocationByAddress) {
            addGeocodeControl(ALA.MapConstants.DRAW_TYPE.POINT_TYPE);
        }

        if (options.allowSearchRegionByAddress) {
            addGeocodeControl(ALA.MapConstants.DRAW_TYPE.POLYGON_TYPE);
        }

        if (enableDrawing) {
            initDrawingControls(options);
        }

        if (options.allowKnownShapesControl && options.knownShapesOptions && options.knownShapesOptions.featuresServiceUrl && options.knownShapesOptions.regionListUrl) {
            addKnownShapeControl(options.knownShapesOptions);
        }

        if (options.repairGeometry) {
            self.subscribe(self.addRepairGeometryControl);
        }

        if(options.trackWindowHeight) {
            addWindowResizeListener();
            adjustMapContainerHeight();
        }

        if (options.showReset) {
            self.addButton("<span class='ala-map-reset fa fa-refresh reset-map' title='Reset map'></span>", self.resetMap, "bottomright");
        }

        if (options.addGeometryFromLocalFile) {
            addFileInputControl(options);
        }

        // fix for Google Mutant not refreshing the tiles when the map is first loaded. This is a workaround for a bug in Google Mutant.
        if (typeof L.GridLayer.GoogleMutant === "function" && options.baseLayer instanceof L.GridLayer.GoogleMutant) {
            let refreshMapInterval = setInterval(() => {
                console.log("[ALA-Map] attempting to refresh Google Mutant map tiles.");
                let clearIntervalFlag = false;
                if (options.baseLayer._mutant) {
                    options.baseLayer._checkZoomLevels && options.baseLayer._checkZoomLevels();
                    clearIntervalFlag = true;
                }

                if (clearIntervalFlag) {
                    clearInterval(refreshMapInterval);
                }
            }, 500);
        }

        // If the map container is not visible, add a listener to trigger a redraw once it becomes visible.
        // This avoids problems with the map viewport being initialised to an incorrect size because Leaflet could not
        // determine the size of the container.
        var container = $("#" + id);
        if (!container.is(":visible")) {
            container.onImpression({
                callback: self.redraw
            });
        }

        // make sure the base layers never sit on top of other layers when the base layer is changed
        mapImpl.on('baselayerchange', function (event) {
            currentBaseLayer = event.layer;

            if (event.layer.setZIndex) {
                event.layer.setZIndex(-1);
            }
        });

        // when an overlay layer is selected, bring it to the front and mark it as selected
        mapImpl.on('overlayadd', function (e) {
            if (e && e.layer) {
                overlayLayerSelect(e.layer);
            }
        });

        // when an overlay layer is de-selected, remove selected marker
        mapImpl.on('overlayremove', function (e) {
            if (e && e.layer) {
                overlayLayerDeselect(e.layer);
            }
        });

        mapImpl.on('pm:remove', function (e) {
            self.removeLayer(e.layer);
        });
    }

    /**
     * Populate any missing configuration items with the default values.
     * @param currentOptions
     */
    function populateDefaultOptions(currentOptions) {
        _.defaults(currentOptions, DEFAULT_OPTIONS);

        populateDefaultBaseLayerOptions(currentOptions);

        console.log("[ALA-Map] Default options have been set.");
    }

    /**
     * Sets up map base layers - options.baseLayer specifies the default and options.otherLayers specifies the available base layers.
     * If baseLayer is not set, it will be set to the default base layer.
     * If otherLayers is not set, it will be set to the default list, with the default base layer included if it is one of the pre-defined base layers.
     * If otherLayers is provided, the layer set as baseLayer must be included in the otherLayers object.
     *
     * @param currentOptions
     */
    function populateDefaultBaseLayerOptions(currentOptions){
        var selectedBaseLayerName = '';

        // get the name and object for the default selected base layer
        var defaultBaseLayerName = '';
        var defaultBaseLayerObject = null;
        for (var availableDefaultLayerName in AVAILABLE_BASE_LAYERS) {
            var availableDefaultLayerData = AVAILABLE_BASE_LAYERS[availableDefaultLayerName];

            if (availableDefaultLayerData.defaultSelected) {
                defaultBaseLayerName = availableDefaultLayerName;
                defaultBaseLayerObject = L.tileLayer(availableDefaultLayerData.url, availableDefaultLayerData.options);
                break;
            }
        }
        console.log("[ALA-Map] Found default base layer from settings '" + defaultBaseLayerName + "'.");

        // if options.baseLayer is not set, set to default selected base layer object
        if (_.isUndefined(currentOptions.baseLayer)) {
            currentOptions.baseLayer = defaultBaseLayerObject;
            selectedBaseLayerName = defaultBaseLayerName;
            console.log("[ALA-Map] No default base layer specified, set default base layer '" + selectedBaseLayerName + "'.");
        }

        // if options.baseLayer is a string, set to matching built-in base layer object
        if (_.isString(currentOptions.baseLayer)) {
            for (var availableStringLayerName in AVAILABLE_BASE_LAYERS) {
                var availableStringLayerData = AVAILABLE_BASE_LAYERS[availableStringLayerName];
                if (currentOptions.baseLayer.replace(' ', '').toUpperCase() === defaultBaseLayerName.replace(' ', '').toUpperCase()) {
                    currentOptions.baseLayer = defaultBaseLayerObject;
                    selectedBaseLayerName = defaultBaseLayerName;
                    console.log("[ALA-Map] Set default base layer from specified string '" + selectedBaseLayerName + "'.");
                    break;
                } else if (
                    availableStringLayerName.toString().replace(' ', '').toUpperCase() ===
                    currentOptions.baseLayer.replace(' ', '').toUpperCase() ||
                    availableStringLayerData.title.replace(' ', '').toUpperCase() ===
                    currentOptions.baseLayer.replace(' ', '').toUpperCase()) {

                    currentOptions.baseLayer = L.tileLayer(availableStringLayerData.url, availableStringLayerData.options);
                    selectedBaseLayerName = availableStringLayerName;
                    console.log("[ALA-Map] Set default base layer from specified string matching title or id '" + selectedBaseLayerName + "'.");
                    break;
                }
            }

            if (_.isString(currentOptions.baseLayer)) {
                console.warn("[ALA-Map] Unrecognised base layer name: '" + currentOptions.baseLayer + "', " +
                    "supported base layers are '" + Object.keys(AVAILABLE_BASE_LAYERS).sort().join("', '") + "'. " +
                    "Using default base layer '" + defaultBaseLayerName + "'.");
                currentOptions.baseLayer = defaultBaseLayerObject;
                selectedBaseLayerName = defaultBaseLayerName;
            }
        }

        // if options.baseLayer is an object, assume it is a Layer
        if(!_.isObject(currentOptions.baseLayer)){
            // anything else for options.baseLayer is an error
            throw new Error("[ALA-Map] Unexpected value for options.baseLayer: '" + typeof currentOptions.baseLayer + "' - '" + currentOptions.baseLayer + "'.")
        }

        // if options.otherLayers is not set, set to default base layers (including options.baseLayer)
        if (_.isNull(currentOptions.otherLayers) || _.isUndefined(currentOptions.otherLayers)) {
            currentOptions.otherLayers = {};
            for (var availableOtherLayerName in AVAILABLE_BASE_LAYERS) {
                var availableOtherLayerData = AVAILABLE_BASE_LAYERS[availableOtherLayerName];
                if (availableOtherLayerName.replace(' ', '').toUpperCase() === selectedBaseLayerName.replace(' ', '').toUpperCase()) {
                    currentOptions.otherLayers[availableOtherLayerData.title] = currentOptions.baseLayer;
                    console.log("[ALA-Map] Added base layer to collection because it matched default base layer name '" + availableOtherLayerData.title + "'.");
                } else if (availableOtherLayerData.url === currentOptions.baseLayer._url) {
                    currentOptions.otherLayers[availableOtherLayerData.title] = currentOptions.baseLayer;
                    console.log("[ALA-Map] Added base layer to collection because it matched default base layer url '" + availableOtherLayerData.title + "'.");
                } else if (availableOtherLayerData.defaultInList && currentOptions.defaultLayersControl) {
                    currentOptions.otherLayers[availableOtherLayerData.title] = L.tileLayer(availableOtherLayerData.url, availableOtherLayerData.options);
                    console.log("[ALA-Map] Added base layer to collection because defaultLayersControl is true and settings say add by default '" + availableOtherLayerData.title + "'.");
                }
            }
        }

        // if options.otherLayers is set, it must be an object.
        if(!_.isNull(currentOptions.otherLayers) && !_.isUndefined(currentOptions.otherLayers) && !_.isObject(currentOptions.otherLayers)){
            throw new Error("[ALA-Map] Unexpected value for options.otherLayers: '" + typeof currentOptions.otherLayers + "' - '" + currentOptions.otherLayers + "'.")
        }

        // For each property of the object,
        // - if the property is an object, assume it is a Layer.
        // - if the property is a string, set to the matching built-in layer.
        // The options.baseLayer object must be one of the property values, it is an error if not.
        for (var optionsOtherLayerKey in currentOptions.otherLayers) {
            var optionsOtherLayerValue = currentOptions.otherLayers[optionsOtherLayerKey];
            if(_.isString(optionsOtherLayerValue)){
                var optionsOtherLayerData = AVAILABLE_BASE_LAYERS[optionsOtherLayerValue];
                if (optionsOtherLayerKey.replace(' ', '').toUpperCase() === selectedBaseLayerName.replace(' ', '').toUpperCase()) {
                    currentOptions.otherLayers[optionsOtherLayerKey] = currentOptions.baseLayer;
                    console.log("[ALA-Map] Added named base layer to collection because it matched default base layer name '" + optionsOtherLayerKey + "'.");
                } else if (optionsOtherLayerData.url === currentOptions.baseLayer._url) {
                    currentOptions.otherLayers[optionsOtherLayerKey] = currentOptions.baseLayer;
                    console.log("[ALA-Map] Added named base layer to collection because it matched default base layer url '" + optionsOtherLayerKey + "'.");
                } else {
                    currentOptions.otherLayers[optionsOtherLayerKey] = L.tileLayer(optionsOtherLayerData.url, optionsOtherLayerData.options);
                    console.log("[ALA-Map] Added base layer matching string in otherLayers '" + optionsOtherLayerKey + "'.");
                }
            } else if(!_.isObject(optionsOtherLayerValue)){
                throw new Error("[ALA-Map] Unexpected value for options.otherLayers['" + optionsOtherLayerKey + "']: '" + typeof optionsOtherLayerValue + "' - '" + optionsOtherLayerValue + "'.")
            }
        }

        console.log("[ALA-Map] Populated defaults for options.baseLayer with url '" + (currentOptions.baseLayer ? currentOptions.baseLayer._url : '') + "'" +
            " and options.otherLayers '" + (currentOptions.otherLayers ? Object.keys(currentOptions.otherLayers).sort().join(', ') : '') + "'.");
    }

    /**
     * Initialise the drawing controls that appear on the left side of the map panel
     * @param currentOptions
     */
    function initDrawingControls(currentOptions) {
        var drawOptions = currentOptions.drawOptions || {},
            editOptions;

        _.defaults(drawOptions, DEFAULT_DRAW_OPTIONS);
        if(drawOptions.edit){
            editOptions = currentOptions.editOptions || {};
            _.defaults(editOptions, DEFAULT_EDIT_DRAW_OPTIONS);
        } else {
            editOptions = false;
        }

        drawControl = {
            edit: editOptions,
            draw: drawOptions
        };
        if (editOptions) {
            mapImpl.pm.addControls({
                position: "topleft",
                drawMarker: drawOptions.marker !== false,
                drawPolyline: drawOptions.polyline !== false,
                drawRectangle: drawOptions.rectangle !== false,
                drawPolygon: drawOptions.polygon !== false,
                drawCircle: drawOptions.circle !== false,
                drawCircleMarker:false,
                drawText: false,
                cutPolygon: true,
                dragMode: true,
                removalMode: true,
                rotateMode: true
            });

            mapImpl.pm.setGlobalOptions({
                limitMarkersToCount: 100, // adding all marker can cause performance issues when site is large
                allowSelfIntersection: options.allowSelfIntersection, // enable or disable self-intersection for polygons
                hideMiddleMarkers: false,
                snappable: false,
                // below are styles for drawn shapes
                hintlineStyle: options.style,
                templineStyle: options.style,
                pathOptions: options.style
            });

            addCustomCancelActionToEditModes();
        }

        function onLayerCreated(layerType, layer) {
            var geoJSON = layer.toGeoJSON && layer.toGeoJSON();
            if (geoJSON) {
                self.startLoading();
                var promise = typeof options.validateImportedShapes == "function" ? options.validateImportedShapes(geoJSON) : {success: true}
                Promise.resolve(promise).then(function (response) {
                    self.finishLoading();
                    if (!response.success) {
                        console.error("[ALA-Map] Imported geometry was rejected by validateImportedShapes callback.");
                        var ignore = confirm(response.message + "\nClick OK to remove the geometry, or Cancel to keep it on the map.");
                        if (ignore) {
                            console.log("[ALA-Map] User asked to remove the geometry regardless of validation fail.");
                            mapImpl.removeLayer(layer);
                        } else {
                            console.log("[ALA-Map] User asked to keep the geometry regardless of validation fail.");
                            addCreatedLayer(layerType, layer);
                        }
                    } else {
                        console.log("[ALA-Map] Geometry passed validation!");
                        addCreatedLayer(layerType, layer);
                    }
                }, function (response) {
                    console.error("[ALA-Map] Error validating imported geometry: " + response.message);
                    self.finishLoading();
                    var message = response.message || "An error occurred while trying find validity of the created shape";
                    var ignore = confirm(message + ".\nClick OK to remove the geometry, or Cancel to keep it on the map.");
                    if (ignore) {
                        console.log("[ALA-Map] User asked to remove the geometry regardless of validation error.");
                        mapImpl.removeLayer(layer);
                    } else {
                        console.log("[ALA-Map] User selected to keep geometry regardless of validation error.");
                        addCreatedLayer(layerType, layer);
                    }
                });
            }
        }

        function addCreatedLayer(layerType, layer){
            if (normaliseLayerType(layerType) === ALA.MapConstants.LAYER_TYPE.MARKER) {
                if (currentOptions.singleMarker) {
                    markers = [];
                }

                if (currentOptions.draggableMarkers) {
                    layer.options.draggable = true;
                    layer.on("dragend", self.notifyAll);
                }

                addMarker(layer, true);
            } else {
                addLayer(layer, true);
            }

            // set styling based on the shape being valid or invalid
            if (layer.toGeoJSON && layer.setStyle) {
                let geoJSON = layer.toGeoJSON();
                let style = getStyleForGeoJSON(geoJSON);
                layer.setStyle(style);
            }

            mapImpl.fire("ala-map:create", {shape: layerType, layer: layer});
        }

        mapImpl.on("pm:create", function (event) {
            onLayerCreated(event.shape, event.layer);
        });

        mapImpl.on("pm:globaleditmodetoggled", function (event) {
            handleGlobalModeToggle("editMode", event.enabled);
        });

        mapImpl.on("pm:globaldragmodetoggled", function (event) {
            handleGlobalModeToggle("dragMode", event.enabled);
        });

        mapImpl.on("pm:globalremovalmodetoggled", function (event) {
            handleGlobalModeToggle("removalMode", event.enabled);
        });

        mapImpl.on("pm:globalcutmodetoggled", function (event) {
            handleGlobalModeToggle("cutPolygon", event.enabled);
        });

        mapImpl.on("pm:globalrotatemodetoggled", function (event) {
            handleGlobalModeToggle("rotateMode", event.enabled);
        });

        mapImpl.on("pm:drawstart", function (event) {
            drawingStarted(event.shape);
        });

        mapImpl.on("pm:cut", function (event) {
            // remove original layer from both map and drawItem feature layer
            self.removeLayer(event.originalLayer);
            mapImpl.removeLayer(event.originalLayer);
            // get current layer style
            var originalStyle = event.originalLayer.options.style;
            if (event.layer instanceof L.LayerGroup) {
                event.layer.eachLayer(function (layer) {
                    // ignore style if it is a function and use the function provided when map was initialised
                    let options = typeof originalStyle == "function" ? null : {style: originalStyle ? Object.assign({}, originalStyle) : null};
                    copyPropertiesFromSourceToDestination(event.originalLayer, layer);
                    if (layer.toGeoJSON) {
                        // remove the cut layer added by geoman
                        self.removeLayer(layer);
                        mapImpl.removeLayer(layer);
                        // get GeoJSON and repair invalid shapes
                        let geoJSON = layer.toGeoJSON();
                        geoJSON = ALA.MapUtils.repairGeoJSON(geoJSON);
                        self.setGeoJSON(geoJSON, options);
                    }
                    else
                        addLayer(layer, true);
                });
            }
            else {
                // ignore style if it is a function and use the function provided when map was initialised
                let options = typeof originalStyle == "function" ? null : {style: originalStyle ? Object.assign({}, originalStyle) : null};
                let layer = event.layer;
                copyPropertiesFromSourceToDestination(event.originalLayer, layer);
                if (layer.toGeoJSON) {
                    // remove the cut layer added by geoman
                    self.removeLayer(layer);
                    mapImpl.removeLayer(layer);
                    // get GeoJSON and repair invalid shapes
                    let geoJSON = layer.toGeoJSON();
                    geoJSON = ALA.MapUtils.repairGeoJSON(geoJSON);
                    self.setGeoJSON(geoJSON, options);
                }
                else
                    addLayer(layer, true);
            }
        });

        registerSpinnerEvents();

        updateCircleFeaturesToIncludeTypeAndRadius();
    }

    function copyPropertiesFromSourceToDestination(sourceLayer, destinationLayer) {
        if (sourceLayer.feature && sourceLayer.feature.properties) {
            destinationLayer.feature = destinationLayer.feature || {};
            destinationLayer.feature.properties = destinationLayer.feature.properties || {};
            destinationLayer.feature.properties = Object.assign({}, sourceLayer.feature.properties, destinationLayer.feature.properties);
            self.clearProperties(destinationLayer.feature, PROPERTIES_TO_REMOVE.concat(["name"]));
        }

        return destinationLayer;
    }

    function addWindowResizeListener() {
        window.addEventListener('resize', adjustMapContainerHeight);
    }

    function adjustMapContainerHeight() {
        var height = window.innerHeight - DEFAULT_MAP_HEIGHT_BUFFER;
        if (height >= options.minMapHeight) {
            $('#'+id).height(height);
            mapImpl && mapImpl.invalidateSize();
        }
    }

    function registerSpinnerEvents() {
        var loadingEvents = ["movestart", "dragstart", "zoomstart"];

        loadingEvents.forEach(function (eventName) {
            mapImpl.on(eventName, function () {
                self.startLoading();
            })
        });

        var loadingFinishedEvents = ["moveend", "dragend", "zoomend"];
        loadingFinishedEvents.forEach(function (eventName) {
            mapImpl.on(eventName, function () {
                self.finishLoading();
            })
        });
    }

    // Determines if existing items need to be removed before adding a new item
    function drawingStarted(layerType) {
        layerType = normaliseLayerType(layerType);
        if (layerType === ALA.MapConstants.LAYER_TYPE.MARKER) {
            if (options.singleMarker) {
                markers.forEach(function (marker) {
                    drawnItems.removeLayer(marker);
                });
                markers = [];
                if (options.markerOrShapeNotBoth) {
                    drawnItems.clearLayers();
                }
            }
        } else if (options.singleDraw) {
            drawnItems.clearLayers();
            if (options.markerOrShapeNotBoth) {
                markers.forEach(function (marker) {
                    drawnItems.removeLayer(marker);
                });
                markers = [];
            }
        }
    }

    function normaliseLayerType(layerType) {
        if (!layerType) {
            return layerType;
        }

        if (!_.isString(layerType)) {
            return layerType;
        }

        if (layerType.toLowerCase() === "line") {
            return "polyline";
        }

        return layerType.toLowerCase();
    }

    /**
     * Adding custom cancel button as Geoman free version does not come with cancel button.
     */
    function addCustomCancelActionToEditModes() {
        if (!mapImpl.pm || !mapImpl.pm.Toolbar || !mapImpl.pm.Toolbar.changeActionsOfControl) {
            return;
        }

        var modeConfigs = [
            {name: "editMode", title: "Cancel edit changes", cancelActionName: "editModeCancel"},
            {name: "dragMode", title: "Cancel drag changes", cancelActionName: "dragModeCancel"},
            {name: "cutPolygon", title: "Cancel cut changes", cancelActionName: "cutPolygonCancel"},
            {name: "removalMode", title: "Cancel remove changes", cancelActionName: "removalModeCancel"},
            {name: "rotateMode", title: "Cancel rotate changes", cancelActionName: "rotateModeCancel"}
        ];

        modeConfigs.forEach(function (modeConfig) {
            mapImpl.pm.Toolbar.changeActionsOfControl(modeConfig.name, [
                "finishMode", // complete the mode action and save changes
                { // custom cancel action
                    text: "Cancel",
                    name: modeConfig.cancelActionName,
                    title: modeConfig.title,
                    onClick: function () {
                        cancelGlobalModeChanges(modeConfig.name);
                    }
                }
            ]);
        });
    }

    /**
     * Take a snapshot of the current map state when an edit mode is enabled to restore state if the action is cancelled in the future.
     * @param modeName
     * @param enabled
     */
    function handleGlobalModeToggle(modeName, enabled) {
        if (enabled) {
            editModeSnapshotGeoJSON = JSON.stringify(self.getGeoJSON());
            snapshotMode = modeName;
            return;
        }

        // Clear the snapshot if the mode has finished operation only if it is the same mode that was turned on
        // when the snapshot was taken.
        if (snapshotMode === modeName) {
            editModeSnapshotGeoJSON = null;
            snapshotMode = null;
        }

        if (!suppressEditModeNotify) {
            self.notifyAll();
        }
    }

    /**
     * Restore map to state before mode was enabled, and disable the mode.
     * This is triggered when the user clicks the custom cancel button added to the mode actions.
     * @param modeName
     */
    function cancelGlobalModeChanges(modeName) {
        if (!editModeSnapshotGeoJSON) {
            return;
        }

        if (snapshotMode && snapshotMode !== modeName) {
            return;
        }

        var snapshot = editModeSnapshotGeoJSON;

        suppressEditModeNotify = true;
        disableGlobalMode(modeName);
        suppressEditModeNotify = false;

        restoreGeoJSONSnapshot(snapshot);
        editModeSnapshotGeoJSON = null;
        snapshotMode = null;
    }

    /**
     * Disable the global mode if it is enabled.
     * This is used when cancelling an edit action to turn off the mode that was turned on when the snapshot was taken.
     * @param modeName
     */
    function disableGlobalMode(modeName) {
        if (modeName === "editMode" && mapImpl.pm.globalEditModeEnabled()) {
            mapImpl.pm.disableGlobalEditMode();
        } else if (modeName === "dragMode" && mapImpl.pm.globalDragModeEnabled()) {
            mapImpl.pm.disableGlobalDragMode();
        } else if (modeName === "cutPolygon" && mapImpl.pm.globalCutModeEnabled()) {
            mapImpl.pm.disableGlobalCutMode();
        } else if (modeName === "removalMode" && mapImpl.pm.globalRemovalModeEnabled()) {
            mapImpl.pm.disableGlobalRemovalMode();
        } else if (modeName === "rotateMode" && mapImpl.pm.globalRotateModeEnabled()) {
            mapImpl.pm.disableGlobalRotateMode();
        }
    }

    function restoreGeoJSONSnapshot(snapshotGeoJSON) {
        drawnItems.clearLayers();
        markers = [];

        if (!snapshotGeoJSON) {
            self.notifyAll();
            return;
        }

        self.setGeoJSON(snapshotGeoJSON);
    }

    // This is a workaround for https://github.com/Leaflet/Leaflet/issues/2888
    // The GeoJSON standard does not support Circle types, so Leaflet treats circles as points. This workaround adds a
    // 'point_type' attribute to the the feature's properties with value 'Circle', and adds the radius, so at least the
    // feature properties include the circle details. This is still valid GeoJSON.
    function updateCircleFeaturesToIncludeTypeAndRadius() {
        var circleToGeoJSON = L.Circle.prototype.toGeoJSON;
        L.Circle.include({
            toGeoJSON: function () {
                var feature = circleToGeoJSON.call(this);
                // keep existing properties if they exist
                feature.properties = feature.properties || {};
                // adding a generic type property to distinguish MERIT Point of Interest (POI) from types such as circle, pid, marker.
                feature.properties.type = ALA.MapConstants.DRAW_TYPE.CIRCLE_TYPE,
                feature.properties.point_type = ALA.MapConstants.DRAW_TYPE.CIRCLE_TYPE,
                feature.properties.radius = this.getRadius()
                return feature;
            }
        });
    }

    function defaultPopupContent(feature) {
        var popupContent = "";
        var rows = [];
        for (var property in feature.properties) {
            if (feature.properties.hasOwnProperty(property))
                rows.push("<tr><td>" + _.escape(property) + "</td><td>" + _.escape(feature.properties[property]) + "</td></tr>");
        }

        if (rows.length > 0)
            popupContent = "<div class='table-responsive'><table class='table'><tbody>" + rows.join("") + "</tbody></table></div>";

        return popupContent;
    }

    /**
     * Callback function for rendering GeoJSON features. This function supports rendering WMS layers for features with
     * a 'pid' property, and also supports creating popups based on feature properties.
     * @param feature
     * @param layer
     * @param layerOptions
     */
    function onEachFeatureWithWMSLayerSupport(feature, layer, layerOptions) {
        var wmsOptions = {};
        // copy properties object to prevent sharing between features in a collection
        if (feature.properties) {
            feature.properties = Object.assign({}, feature.properties);
        }

        Object.assign(wmsOptions, layerOptions.wmsOptions);
        updateFeatureProperties(feature, layer);
        self.assignFeatureId(layer, feature);
        assignNameToFeature(layer, feature);

        //Create a popup content
        if(feature.properties && feature.properties.popupContent)
            layer.bindPopup(feature.properties.popupContent);
        else if (feature.properties) {
            var popupContent = defaultPopupContent(feature);
            popupContent && layer.bindPopup(popupContent);
        }

        if (feature.properties && feature.properties.tooltipContent && layer.bindTooltip) {
            layer.bindTooltip(feature.properties.tooltipContent, options.tooltipOptions);
        }

        if (feature.properties && feature.properties.pid) {
            if ((feature.geometry.type === ALA.MapConstants.DRAW_TYPE.POINT_TYPE) && (feature.properties.type === "point")) {
                wmsOptions.layers = "ALA:Points"
                wmsOptions.opacity = 1.0
            }
            layer = createWmsLayer(feature.properties.pid, wmsOptions);
            var removeWmsLayerOnClick = function (e) {
                if (mapImpl.pm && mapImpl.pm.globalRemovalModeEnabled && mapImpl.pm.globalRemovalModeEnabled()) {
                    var bounds = layer.getBounds();
                    if (bounds && bounds.contains(e.latlng)) {
                        self.removeLayer(layer);
                    }
                }
            };

            layer.on("add", function () {
                mapImpl.on("click", removeWmsLayerOnClick);
            });

            layer.on("remove", function () {
                mapImpl.off("click", removeWmsLayerOnClick);
            });
        }

        applyLayerOptions(layer, layerOptions);
        drawnItems.addLayer(layer);
        if (layer.bringToFront) {
            layer.bringToFront();
        }

        layerCreatedByGeoJSON = layer;
    }

    /**
     * Assign the feature properties to the layer, ensuring that if the layer already has feature properties,
     * they are not overwritten but merged with the new properties.
     * @param feature
     * @param layer
     */
    function updateFeatureProperties(feature, layer) {
        if (feature.properties) {
            if (!layer.feature) {
                layer.feature = {
                    type: "Feature",
                    properties: feature.properties
                };
            }
            else if (!layer.feature.properties) {
                layer.feature.properties = feature.properties;
            }
            else {
                layer.feature.properties = Object.assign(layer.feature.properties, feature.properties);
            }
        }
    }

    function assignNameToFeature(layer, feature, additionalNamesList) {
        if (!options.assignNameEnabled)
            return;

        if (feature.properties && feature.properties.name) {
            return;
        }

        var listOfFeatureNames = additionalNamesList || [];
        console.log("[ALA-Map] Assigning name to feature, checking existing features for names.");
        drawnItems.eachLayer(function (layer) {
            if (layer.feature && layer.feature.properties && layer.feature.properties.name) {
                listOfFeatureNames.push(layer.feature.properties.name);
            }
        });

        var namePrefix = options.namePrefix || 'Feature ',
            nextNameIndex = listOfFeatureNames.length + 1,
            newName = namePrefix + nextNameIndex;

        while (listOfFeatureNames.includes(newName)) {
            nextNameIndex++;
            newName = namePrefix + nextNameIndex;
        }

        if (layer) {
            layer.feature = layer.feature || {};
            layer.feature.type = layer.feature.type || "Feature";
            layer.feature.properties = layer.feature.properties || {};
            layer.feature.properties.name = newName;
        }
        feature.properties = feature.properties || {};
        feature.properties.name = newName;
        listOfFeatureNames.push(newName);
    }

    // Adds the lat/lng coordinates to the bottom of the map panel
    function addCoordinates() {
        L.control.coordinates({
            position: "bottomright",
            decimals: 2,
            enableUserInput: false,
            useLatLngOrder: true
        }).addTo(mapImpl);
    }

    // Adds a loading spinner to the top right of the map
    function addLoadingControl() {
        var loadingControl = L.Control.loading({
            separate: true,
            position: "topright"
        });
        mapImpl.addControl(loadingControl);
    }

    // The container div is expected to have an attribute 'data-leaflet-img' which contains the path to the Leaflet images.
    // The path is the absolute URL, minus the host/port.
    function getLeafletImageLocation() {
        return $("#" + id).attr("data-leaflet-img");
    }

    // Display an input field and search button to allow the user to enter an address, then perform a geocode address
    // search and place a marker on the map
    function addGeocodeControl(drawType) {
        var prompt = "Search for an address or location";
        if (drawType == ALA.MapConstants.DRAW_TYPE.POLYGON_TYPE) {
            prompt = "Search for a region, area or address";
        }

        var geocodeControl = L.Control.geocoder({
            position: "topleft",
            placeholder: prompt,
            defaultMarkGeocode: false,
            geocoder: new L.Control.Geocoder.Nominatim({
                geocodingQueryParams: {polygon_geojson: 1, dedupe: 1}
            })
        }).addTo(mapImpl);

        var button = $(geocodeControl._container).find("a");
        button.attr("title", prompt);

        if (drawType == ALA.MapConstants.DRAW_TYPE.POINT_TYPE) {
            button.addClass("geocoder-icon-override fa fa-crosshairs");
        }


        geocodeControl.on('markgeocode', function (result) {
            if (drawType == ALA.MapConstants.DRAW_TYPE.POINT_TYPE) {
                self.addMarker(result.geocode.center.lat, result.geocode.center.lng, null);
            } else if (drawType == ALA.MapConstants.DRAW_TYPE.POLYGON_TYPE) {
                var geojson = {
                    type: "Feature",
                    geometry: result.geocode.properties.geojson,
                    properties: {}
                };

                if (options.geocodeRegionOptions.pointToCircle) {
                    // when selecting a geocoded region that has a Point type, we will convert it to a circle with a
                    // specific radius
                    if (geojson.geometry.type == ALA.MapConstants.DRAW_TYPE.POINT_TYPE) {
                        geojson.properties.type = ALA.MapConstants.DRAW_TYPE.CIRCLE_TYPE;
                        geojson.properties.point_type = ALA.MapConstants.DRAW_TYPE.CIRCLE_TYPE;
                        geojson.properties.radius = options.geocodeRegionOptions.pointRadiusMeters;
                    }
                }

                var featureGroup = self.setGeoJSON(geojson);
                if (options.zoomToObject) {
                    featureGroup && featureGroup.getBounds && mapImpl.fitBounds(featureGroup.getBounds(), {maxZoom: options.maxAutoZoom, animate: ANIMATE});
                }
            } else {
                self.addMarker(result.geocode.center.lat, result.geocode.center.lng, null);
            }
            //Fire a 'SearchEventFired' for site creation
            mapImpl.fire("searchEventFired");

        }, geocodeControl);
    }

    /**
     * Adds a file input control to the map using the leaflet-filelayer plugin, which allows the user to load
     * GeoJSON, KML, GPX or Shapefile (in zip format) files from their local machine onto the map.
     * The file is parsed and added as a layer to the map, with support for WMS layers if the GeoJSON features have a 'pid' property.
     * @param options
     * @returns {*}
     */
    function addFileInputControl(options) {
        if (typeof L.Control.advancedFileLayerLoad === "undefined") {
            console.error("[ALA-Map] L.Control.advancedFileLayerLoad is not defined. You must include the leaflet-filelayer plugin to use the file input control.");
            return;
        }

        var controlOptions = _.defaults( options.fileInputControlOptions || {}, {
            addToMap: false,
            fitBounds: false,
            formats: [
                '.geojson',
                '.json', // geojson with non-standard file extension
                '.kml',
                '.kmz', // KML in zip format
                '.gpx',
                '.zip' // shapefile in zip format
            ],
            fileSizeLimit: 5120, // in KB, i.e. 5MB
            layerOptions: {
                onEachFeature: onEachFeatureWithWMSLayerSupport,
            },
            layer: async function (geoJSON) {
                self.startLoading();
                try {
                    var additionalNamesList = [];
                    geoJSON = ALA.MapUtils.toFeatureCollection(geoJSON);
                    self.clearProperties(geoJSON);
                    geoJSON.features.forEach(function (feature) {
                        var clonedAdditionalNamesList = additionalNamesList.slice();
                        self.assignFeatureId(null, feature);
                        assignNameToFeature(null, feature, clonedAdditionalNamesList);
                        additionalNamesList.push(feature.properties.name);
                    });

                    // pop-up a modal to select the feature they like to load.
                    if (options.addAllFeaturesFromFile === false) {
                        geoJSON = await selectFeaturesFromGeoJSON(geoJSON);
                    }

                    // repair if shape is invalid
                    if (!ALA.MapUtils.validateGeoJSON(geoJSON)) {
                        geoJSON = ALA.MapUtils.repairGeoJSON(geoJSON);
                    }

                    if (options.simplifyImportedShapes) {
                        ALA.MapUtils.checkTurfAvailability();
                        var config = _.defaults(options.simplifyOptions || {}, DEFAULT_SIMPLIFICATION_OPTIONS);
                        geoJSON = ALA.MapUtils.simplifyToValidGeoJSON(geoJSON, config.tolerance, config.maxAttempts, config.stepSize, config.maxPoints);
                    }

                    if (options.flattenMultiGeometries) {
                        ALA.MapUtils.checkTurfAvailability();
                        geoJSON = turf.flatten(geoJSON);
                    }

                    if (!geoJSON) {
                        console.error("[ALA-Map] Invalid GeoJSON provided, and unable to repair it.");
                        alert("Invalid Geometry shape provided, and unable to repair it. Please check the data and try again.");
                        self.finishLoading();
                        return Promise.reject(new Error("Invalid Geometry shape provided, and unable to repair it. Please check the data and try again."));
                    }

                    // Having self-intersecting polygons when this is disallowed on geoman will cause shape to be uneditable and appear red,
                    // so we will filter them out here to avoid confusing users.
                    if (!options.allowSelfIntersection) {
                        geoJSON = self.filterOutSelfIntersectingFeatures(geoJSON);
                        if (geoJSON.features.length === 0) {
                            console.error("[ALA-Map] All imported features were self-intersecting and have been filtered out.");
                            alert("All imported features were self-intersecting and have been filtered out. Please check the data and try again.");
                            self.finishLoading();
                            return Promise.reject(new Error("All imported features were self-intersecting and have been filtered out. Please check the data and try again."));
                        }
                    }

                    var validate = typeof options.validateImportedShapes == "function" ? options.validateImportedShapes(geoJSON) : {success: true}
                    return Promise.resolve(validate)
                        .then(function (response) {
                            self.finishLoading();
                            if (!response.success) {
                                console.error("[ALA-Map] Imported geometry was rejected by validateImportedShapes callback.");
                                var ignore = confirm(response.message + "\nClick OK to NOT load the geometry, or Cancel to add it to the map.");
                                if (!ignore) {
                                    console.log("[ALA-Map] User asked to add geometry regardless of validation fail.");
                                    // make sure the latest style is applied to the imported layer
                                    controlOptions.layerOptions.style = options.style;
                                    return self.setGeoJSON(geoJSON, controlOptions.layerOptions);
                                }

                                return;
                            }

                            // when geometry is valid
                            controlOptions.layerOptions.style = options.style;
                            return self.setGeoJSON(geoJSON, controlOptions.layerOptions);
                        }, function (response) {
                            console.error("[ALA-Map] Error validating imported geometry: " + response.message);
                            self.finishLoading();
                            var message = response.message || "An error occurred while trying to find the validity of the shape file";
                            var ignore = confirm(message + ".\nClick OK to remove the geometry, or Cancel to add it to the map.");
                            if (!ignore) {
                                console.log("[ALA-Map] User asked to add geometry regardless of error validating.");
                                // make sure the latest style is applied to the imported layer
                                controlOptions.layerOptions.style = options.style;
                                return self.setGeoJSON(geoJSON, controlOptions.layerOptions);
                            }
                        });
                } catch (error) {
                    console.error("[ALA-Map] Error processing GeoJSON layer:", error);
                    self.finishLoading();
                    return Promise.reject(error);
                }
            }
        });

        var fileInputControl = L.Control.advancedFileLayerLoad(controlOptions);
        mapImpl.addControl(fileInputControl);
        fileInputControl.loader.on("data:error", function (event) {
            console.error("[ALA-Map] Error loading file: ");
            console.error(event);
            alert("An error occurred while reading the file. Please fix the file and try again. Error details - " + event.error);
        });

        fileInputControl.loader.on("data:loaded", function (event) {
            console.log("[ALA-Map] File loaded successfully.");
        });
        return fileInputControl;
    }

    function checkBootstrapModal() {
        if (typeof bootstrap === "undefined" || typeof bootstrap.Modal === "undefined") {
            throw new Error("Bootstrap Modal is not available. Please include Bootstrap 5 or later to use the select features modal.");
        }
    }

    async function selectFeaturesFromGeoJSON(geoJSON) {
        checkBootstrapModal();
        var features = geoJSON.features || [geoJSON],
            modalId = options.modalId || "ala-map-select-features-modal",
            modalBodyId = modalId + "-body",
            scriptId = modalId + "-script",
            saveButtonId = modalId + "-save",
            resolve, reject,
            promise = new Promise(function (res, rej) {
                resolve = res;
                reject = rej;
            });
        if (!document.getElementById(modalId)) {
            addModalToBody(modalId);
        }

        if(!document.getElementById(scriptId)) {
            addTableScript(scriptId);
        }

        var modalDOM = document.getElementById(modalId),
            isShownEventRegistered = bootstrap.Modal.getInstance(modalDOM) !== null,
            modal = bootstrap.Modal.getOrCreateInstance(modalDOM),
            handlerPayload = {
                geoJSON: geoJSON,
                modalId: modalId,
                modalBodyId: modalBodyId,
                saveButtonId: saveButtonId,
                modal: modal,
                scriptId: scriptId
            },
            shownHandler = L.Util.bind(listFeaturesWhenModalShown, handlerPayload);
        if (modal._shownHandler) {
            modalDOM.removeEventListener('shown.bs.modal', modal._shownHandler);
        }

        modalDOM.addEventListener('shown.bs.modal', shownHandler);
        modal._shownHandler = shownHandler
        modal._promise = promise;
        modal._resolve = resolve;
        modal._reject = reject;
        modal.show();
        return promise;
    }

    function listFeaturesWhenModalShown() {
        var geoJSON = this.geoJSON,
            modalBodyId = this.modalBodyId,
            scriptId = this.scriptId,
            saveButtonId = this.saveButtonId,
            modal = this.modal,
            modalBody = document.getElementById(modalBodyId),
            saveButton = document.getElementById(saveButtonId),
            templateScript = document.getElementById(scriptId).innerHTML,
            template = Handlebars.compile(templateScript),
            features = geoJSON.features || [geoJSON],
            selectedFeatures = {};


        modalBody.oninput = function (event) {
            var target = event.target;

            if (!target.hasAttribute("data-editable-property")) {
                return;
            }

            var feature = getFeatureFromEvent(event, features),
                property = target.getAttribute("data-editable-property");

            if (!feature) {
                return;
            }

            feature.properties = feature.properties || {};
            feature.properties[property] = target.value;
        };

        modalBody.onchange = function (event) {
            var target = event.target;
            if (target.hasAttribute("data-select-all")) {
                features.forEach(function (feature, index) {
                    var featureId = feature.properties && feature.properties.featureId;
                    selectedFeatures[featureId] = target.checked;
                });

                renderTable(modalBodyId, features, selectedFeatures, template);
                return;
            }

            if (!target.hasAttribute("data-feature-selection")) {
                return;
            }

            var featureId = target.getAttribute("data-feature-id");
            selectedFeatures[featureId] = target.checked;
            renderTable(modalBodyId, features, selectedFeatures, template);
        };

        saveButton.onclick = function () {
            var selected = features.filter(function (feature, index) {
                var featureId = feature.properties && feature.properties.featureId;
                return selectedFeatures[featureId] === true;
            });

            if (selected.length === 0) {
                alert("Please select at least one feature.");
                return;
            }

            geoJSON.features = selected

            modal.hide();
            modal._resolve(geoJSON);
        };

        renderTable(modalBodyId, features, selectedFeatures, template);
    }

    function renderTable (modalBodyId, features, selectedFeatures, template) {
        var viewModel = createViewModel(features, selectedFeatures),
            html = template(viewModel),
            modalBody = document.getElementById(modalBodyId);

        modalBody.innerHTML = html;
        var selectAllCheckbox = modalBody.querySelector(
            "[data-select-all]"
        );

        if (!selectAllCheckbox) {
            return;
        }

        var selectedCount = features.filter(function (feature, index) {
            var featureId = feature.properties && feature.properties.featureId;
            return selectedFeatures[featureId] === true;
        }).length;

        selectAllCheckbox.indeterminate =
            selectedCount > 0 &&
            selectedCount < features.length;
    }

    function getFeatureFromEvent(event, features) {
        var index = event.target.getAttribute("data-feature-index");
        return features[parseInt(index, 10)];
    }

    function createViewModel(features, selectedFeatures) {
        var allSelected = features.length > 0 &&
            features.every(function (feature, index) {
                var featureId = feature.properties && feature.properties.featureId;
                return selectedFeatures[featureId] === true;
            });
        return {
            allSelected: allSelected,
            features: features.map(function (feature, index) {
                var properties = feature.properties || {},
                    featureId = feature.properties && feature.properties.featureId,
                    otherProperties = [];

                Object.keys(properties).forEach(function (property) {
                    if (
                        property !== "name"
                    ) {
                        otherProperties.push({
                            name: property,
                            value: properties[property] || ""
                        });
                    }
                });

                return {
                    index: index,
                    id: featureId,
                    selected: selectedFeatures[index] === true,
                    name: properties.name || "",
                    selected: selectedFeatures[featureId] === true,
                    otherProperties: otherProperties
                };
            })
        };
    }

    function addModalToBody(modalId) {
        var modalHtml = `<div id="${modalId}" class="modal" tabindex="-1">
          <div class="modal-dialog modal-fullscreen">
            <div class="modal-content">
              <div class="modal-header">
                <h3 class="modal-title">Select shapes to add</h3>
                <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
              </div>
              <div class="modal-body" id="${modalId}-body">
              </div>
              <div class="modal-footer">
                <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                <button id="${modalId}-save" type="button" class="btn btn-primary">Add</button>
              </div>
            </div>
          </div>
        </div>`;

        document.body.insertAdjacentHTML('beforeend', modalHtml);
    }

    function addTableScript (scriptId) {
        var scriptHTML = `
        <script id="${scriptId}" type="text/html">
            <div class="table-responsive">
              <table class="table table-striped table-bordered align-middle">
                <thead>
                  <tr>
                    <th scope="col" class="text-center">
                        <input
                          type="checkbox"
                          class="form-check-input"
                          data-select-all="true"
                          {{#if allSelected}}checked{{/if}}
                        >
                        <span class="ms-1">Select all</span>
                    </th>
                    <th scope="col">Name</th>
                    <th scope="col">Other properties</th>
                  </tr>
                </thead>
                <tbody>
                  {{#each features}}
                    <tr data-feature-index="{{index}}">
                      <td class="text-center">
                        <input
                          type="checkbox"
                          class="form-check-input"
                          data-feature-index="{{index}}"
                          data-feature-id="{{id}}"
                          data-feature-selection="true"
                          {{#if selected}}checked{{/if}}
                        >
                      </td>
                      <td>
                        <input
                          type="text"
                          class="form-control"
                          value="{{name}}"
                          data-feature-index="{{index}}"
                          data-editable-property="name"
                        >
                      </td>
                      <td>
                        <dl class="mb-0">
                          {{#each otherProperties}}
                            <div class="row">
                              <dt class="col-sm-4">{{name}}</dt>
                              <dd class="col-sm-8 mb-1">{{value}}</dd>
                            </div>
                          {{/each}}
                        </dl>
                      </td>
                    </tr>
                  {{/each}}
                </tbody>
              </table>
            </div>
        </script>
        `

        document.body.insertAdjacentHTML('beforeend', scriptHTML);
    }

    /**
     * Creates an instance of the L.Control.TwoStepSelector control and adds it to the map.
     * This control allows the user to select a layer from a list of layers, and then select a shape from that layer, which is then added to the map as a WMS layer.
     * @param options
     */
    function addKnownShapeControl (options) {
        options = Object.assign({
            id: 'regionSelection',
            title: 'Select layer',
            firstStepPlaceholder: 'Choose a layer...',
            secondStepPlaceholder: 'Choose a shape...',
        }, options);
        var featuresServiceUrl = options.featuresServiceUrl,
            regionListUrl = options.regionListUrl,
            regionOptions = {
                firstStepItemLookup: function (populateStep1Callback) {
                    $.ajax({
                        url: regionListUrl,
                        dataType: 'json'
                    }).done(function (data) {
                        var regions = _.sortBy(data.regions, 'value');
                        populateStep1Callback(regions);
                    });
                },
                secondStepItemLookup: function (selectedLayerKey, populateStep2Callback) {
                    $.ajax({
                        url: featuresServiceUrl + '?layerId=' + selectedLayerKey,
                        dataType: 'json'
                    }).done(function (data) {
                        var layers = [];
                        data.forEach(function (layer) {
                            layers.push({key: layer.pid, value: layer.name});
                        });

                        layers = _.sortBy(layers, 'value');
                        populateStep2Callback(layers);
                    });
                },
                selectionAction: function (selectedValue) {
                    self.addWmsLayer(selectedValue);
                }
            };

        mapImpl.addControl(new L.Control.TwoStepSelector(Object.assign({}, options, regionOptions)));
    }

    // Internal method to add a non-Marker layer to the map, to fit the map bounds if configured to do so, and optionally
    // to notify all subscribers that the map has changed.
    function addLayer(layer, notify) {
        self.startLoading();

        layer.addTo(drawnItems);
        self.assignFeatureId(layer, layer.feature);
        assignNameToFeature(layer, layer.feature);

        if (options.zoomToObject && layer.getBounds) {
            mapImpl.fitBounds(drawnItems.getBounds(), {maxZoom: options.maxAutoZoom, animate: ANIMATE});
            mapImpl.invalidateSize();
        }

        if (notify) {
            self.notifyAll();
        }

        self.finishLoading();
    }

    // Internal method to add a Marker to the map, to fit the map bounds if configured to do so, and optionally to notify
    // all subscribers that the map has changed.
    function addMarker(marker, notify) {
        self.startLoading();

        drawingStarted(ALA.MapConstants.LAYER_TYPE.MARKER);

        if (options.draggableMarkers) {
            marker.on("dragend", self.notifyAll);
        }

        var feature = {properties: {}};
        updateFeatureProperties(feature, marker);
        self.assignFeatureId(marker, feature);
        assignNameToFeature(marker, feature);
        marker.addTo(drawnItems);
        markers.push(marker);
        self.finishLoading();
        if (options.zoomToObject) {
            mapImpl.panTo(marker.getLatLng(), {animate: ANIMATE});
            mapImpl.fitBounds(new L.LatLngBounds(marker.getLatLng(), marker.getLatLng()), {maxZoom: SINGLE_POINT_ZOOM});
        }

        if (notify) {
            self.notifyAll();
        }

    }

    // Internal function to create a new WMS layer, but not to add it to the map, or trigger any notifications
    function createWmsLayer(pid, wmsOptions) {
        wmsOptions = wmsOptions || {};
        if (!_.isUndefined(pid) && pid != null) {
            wmsOptions.pid = pid;
            wmsOptions.viewparams = "s:" + pid;
            wmsOptions.wmsFeatureUrl = options.wmsFeatureUrl + pid;

        }

        wmsOptions.callback = function () {
            if (options.zoomToObject) {
                self.fitBounds();
            }
            self.notifyAll();
            self.finishLoading();
        };

        _.defaults(wmsOptions, DEFAULT_WMS_PROPERTIES);

        if ((_.isUndefined(options.wmsLayerUrl) || options.wmsLayerUrl == null) && (_.isUndefined(wmsOptions.wmsLayerUrl) || wmsOptions.wmsLayerUrl == null)) {
            console.error("[ALA-Map] You must specify the wmsLayerUrl option for this map or for the layer.")
        }

        return L.tileLayer.smartWms(wmsOptions.wmsLayerUrl || options.wmsLayerUrl, wmsOptions);
    }

    // Internal function to apply layer-specific options to the provided layer. Handles all the logic to determine if
    // particular options can be applied to different layer types
    function applyLayerOptions(layer, layerOptions) {
        if (_.isUndefined(layerOptions)) {
            layerOptions = {};
        }
        _.defaults(layerOptions, LAYER_OPTIONS);

        if (layer.bindPopup && layerOptions.popup && (!layerOptions.markerWithMouseOver || !layer.setStyle)) {
            layer.bindPopup(layerOptions.popup);
        }

        if (layerOptions.markerWithMouseOver) {
            self.hideLayer(layer);

            var centre = layerOptions.markerLocation ? layerOptions.markerLocation : layer.getBounds().getCenter();
            var placeholder = L.marker(centre);
            placeholder.on("mouseover", function () {
                self.showLayer(layer);
            });
            placeholder.on("mouseout", function () {
                self.hideLayer(layer);
            });

            if (layerOptions.popup) {
                placeholder.bindPopup(layerOptions.popup);
            }
            // this is not considered to be a 'marker' as with those added via addMarker, so don't add it to
            // the 'markers' list.
            drawnItems.addLayer(placeholder);
        }

    }

    function clearMarkers() {
        markers.forEach(function (marker) {
            drawnItems.removeLayer(marker);
        });
        markers = [];
    }

    /**
     * Internal function to add an overlay layer to the layers control.
     * @param {L.Class} layer Layer to add.
     * @param {String} name Text to display for the layer.
     * @param {Boolean} isSelected Whether to add the layer in the selected state or not.
     */
    function overlayLayerAdd(layer, name, isSelected){
        if (layerControl) {
            layerControl.addOverlay(layer, name);
            overlayLayersAvailable.push(layer);
            if (isSelected) {
                mapImpl.addLayer(layer);
                overlayLayerSelect(layer);
            }
            console.log("[ALA-Map] Added " + (isSelected ? 'selected' : 'de-selected') + " overlay layer '" + name + "' to map.");
        } else {
            console.warn("[ALA-Map] Could not add overlay layer '" + name + "' because the layer control is not available. " +
                "Create the layer control before adding an overlay layer.")
        }
    }

    /**
     * Internal function to remove an overlay layer from the layers control.
     * @param {L.Class} layer The layer to remove.
     */
    function overlayLayerRemove(layer){
        if (layerControl) {
            overlayLayerDeselect(layer);
            layerControl.removeLayer(layer);
            var index = overlayLayersAvailable.indexOf(layer);
            if (index > -1) {
                overlayLayersAvailable.splice(index, 1);
            }
        }

        mapImpl.removeLayer(layer);
    }

    /**
     * Internal function to select an overlay layer.
     * @param {L.Class} layer
     */
    function overlayLayerSelect(layer){
        if (!options.preserveZIndex) {
            layer.bringToFront();
        }
        overlayLayersSelected.push(layer);
    }

    /**
     * Internal function to de-select an overlay layer.
     * @param {L.Class} layer
     */
    function overlayLayerDeselect(layer){
        var index = overlayLayersSelected.indexOf(layer);
        if (index > -1) {
            overlayLayersSelected.splice(index, 1);
        }
    }

    function addBaseLayerHeading (containerSelector) {
        var classHeading = 'leaflet-control-layers-base-heading',
            classBaseLayer = 'leaflet-control-layers-base',
            isHeadingPresent = $(containerSelector + ' .' + classHeading).length == 1,
            isBaseLayerPresent = $(containerSelector + ' .' + classBaseLayer).children().length >= 1;

        if (!isHeadingPresent && isBaseLayerPresent)
            $('<label class="' + classHeading + '"><strong>Base layer</strong></label>').insertBefore(containerSelector + ' .' + classBaseLayer);
    };

    function addOverlayHeading(containerSelector) {
        var classHeading = 'leaflet-control-layers-overlays-heading',
            classOverlay = 'leaflet-control-layers-overlays',
            isHeadingPresent = $(containerSelector + ' .' + classHeading).length == 1,
            isOverlayPresent = $(containerSelector + ' .' + classOverlay).children().length >= 1;

        if (!isHeadingPresent && isOverlayPresent)
            $('<label class="' + classHeading + '"><strong>Overlay</strong></label>').insertBefore(containerSelector + ' .' + classOverlay);
    };

    function addBaseLayerAndOverlayHeading (containerSelector) {
        addBaseLayerHeading(containerSelector);
        addOverlayHeading(containerSelector);
    };

    initialiseMap();
};

/**
 * @class
 * @memberOf ALA
 */
ALA.MapUtils = {

    /**
     * Utility method to take a standard GeoJSON object and change the geometry of Point types to Circle types (not
     * supported by the GeoJSON standard). This function assumes that the properties object of the circle features has
     * a property of 'point_type' with a value of 'circle', and a property of 'radius'.
     *
     * I.e. this function will convert
     * <code>
     *      {
     *         "type": "FeatureCollection",
     *         "features": [
     *           {
     *             "type": "Feature",
     *             "properties": {
     *               "point_type": "circle",
     *               "radius": 1027747.8506951465
     *             },
     *             "geometry": {
     *               "type": "Point",
     *               "coordinates": [
     *                 122.51953124999999,
     *                 -13.410994034321702
     *               ]
     *             }
     *           }
     *         ]
     *       }
     * </code>
     * into
     * <code>
     * {
     *     "type": "FeatureCollection",
     *     "features": [
     *       {
     *         "type": "Feature",
     *         "properties": {
     *           "point_type": "circle",
     *           "radius": 1027747.8506951465
     *         },
     *         "geometry": {
     *           "type": "Circle",
     *           "coordinates": [
     *             122.51953124999999,
     *             -13.410994034321702
     *           ],
     *           "centre": [
     *             122.51953124999999,
     *             -13.410994034321702
     *           ],
     *           "radius": 1027747.8506951465
     *         }
     *       }
     *     ]
     *   }
     * </code>
     * @param geoJSON
     * @returns {*}
     */
    getGeometryWithCirclesFromGeoJSON: function (geoJSON) {
        if (!_.isUndefined(geoJSON) && !_.isEmpty(geoJSON.features)) {
            _.each(geoJSON.features, function (feature) {
                if (feature.properties.point_type == ALA.MapConstants.DRAW_TYPE.CIRCLE_TYPE) {
                    feature.geometry.type = ALA.MapConstants.DRAW_TYPE.CIRCLE_TYPE;
                    feature.geometry.centre = feature.geometry.coordinates;
                    feature.geometry.radius = feature.properties.radius;
                }
            })
        }

        return geoJSON;
    },

    /**
     * Performs the opposite of {@link #getGeometryWithCirclesFromGeoJSON} to produce valid standard GeoJSON.
     *
     * @param geoJSON The modified GeoJSON to be converted back to the standard format.
     * @returns {GeoJSON}
     */
    getStandardGeoJSONForCircleGeometry: function (geoJSON) {
        if (!_.isUndefined(geoJSON) && !_.isEmpty(geoJSON.features)) {
            _.each(geoJSON.features, function (feature) {
                if (feature.geometry.type === ALA.MapConstants.DRAW_TYPE.CIRCLE_TYPE) {
                    feature.properties.type = ALA.MapConstants.DRAW_TYPE.CIRCLE_TYPE;
                    feature.properties.point_type = ALA.MapConstants.DRAW_TYPE.CIRCLE_TYPE;
                    feature.properties.radius = feature.geometry.radius;
                    delete feature.geometry.radius;
                    feature.geometry.type = ALA.MapConstants.DRAW_TYPE.POINT_TYPE;
                }
            })
        }

        return geoJSON;
    },

    /**
     * Takes a bare geoJSON geometry object, and wraps it in a full GeoJSON structure with type=FeatureCollection
     *
     * @param geometry The geoJSON geometry object to wrap
     * @returns {Object} Full GeoJSON structure with type=FeatureCollection
     */
    wrapGeometryInGeoJSONFeatureCol: function (geometry) {
        return {
            type: "FeatureCollection",
            features: [
                {
                    type: "Feature",
                    properties: {},
                    geometry: geometry
                }
            ]
        };
    },

    /**
     * Converts a bounding box string of format POLYGON((lng1 lat1, lng2 lat2,...)) (POLYGON or LINESTRING) into an
     * array of coordinates. The order of the latitude and longitude can be controlled by the latFirst parameter.
     *
     * @param bboxString Bounding box string to convert
     * @param latFirst True to produce LAT/LNG points, false to produce LNG/LAT points.
     * @returns {Array} array of points
     */
    bboxToPointArray: function (bboxString, latFirst) {
        var coords = bboxString.replace(/POLYGON|LINESTRING|POINT/g, "").replace(/[\\(|\\)]/g, "");
        var coordsArray = [];
        coords.split(",").forEach(function (item) {
            var coordinates = latFirst ? item.split(" ").reverse() : item.split(" ");
            coordinates = coordinates || [];
            coordinates.forEach(function (t, index) {
                coordinates[index]  = Number.parseFloat(t);
            });
            coordsArray.push(coordinates);
        });

        return coordsArray;
    },

    /**
     * Utility function to create a new marker icon with sensible defaults
     *
     * @param iconUrl {String} The URL to the image for the marker. Mandatory.
     * @param iconOptions {Object} Object containing leaflet Icon configuration options to override the defaults. Optional.
     * @returns {Object} Leaflet Icon object
     */
    createIcon: function (iconUrl, iconOptions) {
        if (_.isUndefined(iconOptions)) {
            iconOptions = {};
        }

        var defaultOptions = {
            iconUrl: iconUrl,
            iconRetinaUrl: iconUrl,
            iconSize: [25, 40],
            popupAnchor: [0, -25]
        };

        _.defaults(iconOptions, defaultOptions);

        return L.icon(iconOptions);
    },

    /**
     * Convenience utility for creating a new marker with optional configuration parameters and popup.
     *
     * @param lat {Number} Latitude of the marker. Mandatory.
     * @param lng {Number} Longitude of the marker. Mandatory.
     * @param popup {String} Text or HTML to display in a popup when the marker is clicked. Optional.
     * @param markerOptions {Object} Standard Leaflet L.Marker configuration options. Optional.
     * @return {Object} Leaflet L.Marker object
     */
    createMarker: function (lat, lng, popup, markerOptions) {
        var marker = L.marker([lat, lng], markerOptions);

        if (popup) {
            marker.bindPopup(popup);
        }

        return marker;
    },

    /**
     * Calculate the area of a given GeoJSON object in square kilometers. The GeoJSON object can be a FeatureCollection or a Feature.
     *
     * For circle geometries, the Properties object must contain an attribute called Radius, with the radius in meters.
     * For features with a 'pid' property, the Properties object must contain an attribute called area_km with the area in square kilometers.
     * @param geoJson {Object} GeoJSON object to calculate the area for
     * @returns {number} The calculated area in square kilometers
     */
    calculateAreaKmSq: function (geoJson) {
        // uses Turf from MapBox. The turf.area function returns the area in square meters.
        var areaSqKm = turf.area(geoJson) / 1000000;

        // Turf (and GeoJSON) doesn't support circles, so check if there are any and add them to the total
        // This will work as long as the radius has been included in the properties object of the feature
        if (geoJson.type == "FeatureCollection") {
            geoJson.features.forEach(function (feature) {
                if (feature.properties.radius) {
                    areaSqKm += ((3.14 * feature.properties.radius * feature.properties.radius) / 1000) / 1000;
                }
                else if (feature.properties && feature.properties.pid && feature.properties.area_km) {
                    areaSqKm += (Number(feature.properties.area_km) - turf.area(feature) / 1000000); // subtract the area of the feature as calculated by turf, and add the area_km property instead
                }
            });
        } else if (geoJson.type == "Feature") {
            if (geoJson.properties.radius) {
                areaSqKm += ((3.14 * geoJson.properties.radius * geoJson.properties.radius) / 1000) / 1000;
            }
            else if (geoJson.properties && geoJson.properties.pid && geoJson.properties.area_km) {
                areaSqKm += (Number(geoJson.properties.area_km) - turf.area(geoJson) / 1000000); // subtract the area of the feature as calculated by turf, and add the area_km property instead
            }
        }

        return areaSqKm;
    },
    checkTurfAvailability: function () {
        if (typeof turf === 'undefined') {
            throw new Error("Turf.js is required.");
        }
    },
    /**
     * Converts a GeoJSON instance to a FeatureCollection.
     * @param geoJSON
     * @returns {FeatureCollection|null}
     */
    toFeatureCollection: function (geoJSON) {
        ALA.MapUtils.checkTurfAvailability()
        switch (geoJSON.type) {
            case "FeatureCollection":
                return turf.clone(geoJSON);
            case "Feature":
                return turf.featureCollection([geoJSON]);
            case "GeometryCollection":
            case "Polygon":
            case "MultiPolygon":
            case "LineString":
            case "MultiLineString":
            case "Point":
            case "MultiPoint":
                let features = [geoJSON].map(geometry => turf.feature(geometry));
                return turf.featureCollection(features);
            default:
                console.error("[ALA-Map] Invalid GeoJSON type: " + geoJSON.type);
                return null;

        }
    },
    toGeometryCollection: function (geoJSON) {
        ALA.MapUtils.checkTurfAvailability()
        switch (geoJSON.type) {
            case "GeometryCollection":
                return turf.clone(geoJSON);
            case "FeatureCollection":
                var geometries = geoJSON.features.map(function (feature) {
                    return feature.geometry;
                });
                return turf.geometryCollection(geometries);
            case "Feature":
                return turf.geometryCollection([geoJSON.geometry]);
            case "Polygon":
            case "MultiPolygon":
            case "LineString":
            case "MultiLineString":
            case "Point":
            case "MultiPoint":
                return turf.geometryCollection([geoJSON]);
            default:
                console.error("[ALA-Map] Invalid GeoJSON type: " + geoJSON.type);
                return null;
        }
    },
    validateGeoJSON: function (geoJSON) {
        ALA.MapUtils.checkTurfAvailability()
        try {
            switch (geoJSON.type) {
                case "FeatureCollection":
                    return geoJSON.features.every(feature => ALA.MapUtils.validateGeoJSON(feature));
                case "Feature":
                    return ALA.MapUtils.validateGeoJSON(geoJSON.geometry);
                case "GeometryCollection":
                    return geoJSON.geometries.every( geometry => ALA.MapUtils.validateGeoJSON(geometry) );
                case "Polygon":
                case "MultiPolygon":
                case "LineString":
                case "MultiLineString":
                case "Point":
                case "MultiPoint":
                    return turf.booleanValid(geoJSON) && !ALA.MapUtils.isSelfIntersecting(geoJSON);
                default:
                    console.error("[ALA-Map] Invalid GeoJSON type: " + geoJSON.type);
                    return false;
            }
        } catch (e) {
            console.error("[ALA-Map] Error validating GeoJSON: " + e.message);
            return false;
        }
    },
    /**
     * Returns true if GeoJSON is self-intersecting. It uses Turf's kinks method.
     * @param geoJSON
     * @returns {boolean}
     */
    isSelfIntersecting: function (geoJSON) {
        ALA.MapUtils.checkTurfAvailability()
        switch (geoJSON.type) {
            case "FeatureCollection":
                return geoJSON.features.some(function (feature) {
                    return ALA.MapUtils.isSelfIntersecting(feature);
                });
                break;
            case "GeometryCollection":
                return geoJSON.geometries.some(function (geometry){
                    return ALA.MapUtils.isSelfIntersecting(geometry);
                });
            default:
                try {
                    var selfIntersection = turf.kinks(geoJSON);
                    return selfIntersection.features.length > 0;
                }
                catch (e) {
                    console.warn("[ALA-Map] Error checking self-intersection: " + e.message);
                    return false;
                }
        }
    },
    repairGeometry: function (feature, features) {
        if (ALA.MapUtils.validateGeoJSON(feature)) {
            features.push(feature);
            return;
        }

        // Remove duplicate coordinates
        let repaired = turf.cleanCoords(feature);

        // Fix ring winding order
        repaired = ALA.MapUtils.rewindFeature(repaired);

        if (ALA.MapUtils.validateGeoJSON(repaired)) {
            features.push(repaired);
            return;
        }

        // Split self-intersecting polygons into valid polygons
        repaired = ALA.MapUtils.repairPolygon(repaired);
        switch (repaired.type) {
            case "FeatureCollection":
                repaired.features.forEach(function (repairedFeature) {
                    if (ALA.MapUtils.validateGeoJSON(repairedFeature)) {
                        features.push(repairedFeature);
                    }
                });
                break;
            case "Feature":
                if (ALA.MapUtils.validateGeoJSON(repaired))
                    features.push(repaired);
                break;
            default:
                repaired = turf.feature(repaired);
                if (ALA.MapUtils.validateGeoJSON(repaired))
                    features.push(repaired);
                break;
        }
    },

    /**
     * Attempts to repair an invalid Polygon or MultiPolygon.
     *
     * @param {FeatureCollection} feature
     * @returns {Feature|FeatureCollection}
     */
    repairGeoJSON: function (geoJSON) {
        if (!geoJSON) {
            return null;
        }

        geoJSON = ALA.MapUtils.toFeatureCollection(geoJSON);
        var features = [];
        geoJSON.features.forEach(function (feature) {
            switch (feature.geometry.type) {
                case "GeometryCollection":
                    let repairedGeometries = [];
                    feature.geometry.geometries.forEach(function (geometry) {
                        ALA.MapUtils.repairGeometry(geometry, repairedGeometries);
                    });

                    if (repairedGeometries.length > 0) {
                        feature.geometry.geometries = repairedGeometries.map(geometry => geometry.type === "Feature" ? geometry.geometry : geometry);
                        features.push(feature);
                    }
                    break;
                default:
                    ALA.MapUtils.repairGeometry(feature, features);
                    break;
            }
        });

        // no feature could be repaired, return null
        if (features.length === 0) {
            return null;
        }

        geoJSON.features = features;
        return geoJSON;
    },

    /**
     * Attempts to repair the winding order of a Polygon, MultiPolygon, LineString or MultiLineString.
     * @param featureOrGeometry
     * @returns {Feature}
     */
    rewindFeature: function (featureOrGeometry) {
        var type = featureOrGeometry.type;
        switch (type) {
            case "Feature":
            case "LineString":
            case "MultiLineString":
            case "Polygon":
            case "MultiPolygon":
                return turf.rewind(featureOrGeometry, { reverse: false });
            default:
                return featureOrGeometry;
        }
    },

    /**
     * Attempts to repair an invalid Polygon or MultiPolygon.
     * @param feature
     * @returns {*}
     */
    repairPolygon: function (feature) {
        var type = feature.type;
        switch (type) {
            case "Feature":
                if (["Polygon", "MultiPolygon"].includes(feature.geometry.type)) {
                    return turf.unkinkPolygon(feature);
                }
                else
                    return feature;
            case "Polygon":
            case "MultiPolygon":
                return turf.unkinkPolygon(feature);
            default:
                return feature;
        }
    },
    /**
     * Simplifies a GeoJSON object to a valid GeoJSON within the specified tolerance and max number of attempts.
     * If the number of coordinates is below a threshold, then the GeoJSON is not simplified.
     * @param geoJSON
     * @param tolerance default 0.0001
     * @param maxAttempts default 7
     * @param stepSize default 5 - must be greater than one
     * @param maxPoints default 2000
     * @returns {*}
     */
    simplifyToValidGeoJSON: function (geoJSON, tolerance, maxAttempts, stepSize, maxPoints) {
        ALA.MapUtils.checkTurfAvailability()
        var attempts = 0,
            simplified = geoJSON;

        tolerance = tolerance || 0.000001;
        stepSize = stepSize || 5;
        if (stepSize <= 1)
            throw new Error("stepSize must be greater than one");
        maxAttempts = maxAttempts || 7;
        maxPoints = maxPoints || 2000;
        let originalPointCount = turf.coordAll(geoJSON).length;
        if (originalPointCount <= maxPoints)
            return geoJSON;

        let lastValidAttempt = geoJSON;
        let finalTolerance = tolerance;
        let pointCount = originalPointCount;
        while (attempts < maxAttempts && pointCount > maxPoints) {
            simplified = turf.simplify(geoJSON, {tolerance: tolerance, highQuality: true});

            if (ALA.MapUtils.validateGeoJSON(simplified)) {
                pointCount = turf.coordAll(simplified).length;
                lastValidAttempt = simplified;
                finalTolerance = tolerance;
            }
            tolerance = tolerance * stepSize;
            attempts++;
        }
        console.log("Simplified shape from "+originalPointCount+" points to "+pointCount+" points, tolerance used:", finalTolerance);

        return lastValidAttempt;
    }
};
