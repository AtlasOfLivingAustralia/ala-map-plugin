
describe("ALA.Map clustered points tests", function () {

    var ID = "mapId";
    var map;
    var clusterGroup;
    var cluster;
    var otherCluster;

    beforeEach(function () {
        $('#mapId').remove();

        $(document.body).html(
            "<div id='" + ID + "' " +
            "data-leaflet-img='pathToLeafletImages' " +
            "style='height:600px;width:100%'></div>"
        );

        map = new ALA.Map(ID, {
            zoomToObject: false
        });

        map.addClusteredPoints([
            {lat: -28, lng: 134, popup: "Record 1"},
            {lat: -28, lng: 134, popup: "Record 2"}
        ], {});

        map.getMapImpl().eachLayer(function (layer) {
            if (layer instanceof L.MarkerClusterGroup) {
                clusterGroup = layer;
            }
        });

        cluster = {
            _icon: document.createElement('div')
        };

        otherCluster = {
            _icon: document.createElement('div')
        };
    });

    afterEach(function () {
        map.getMapImpl().remove();
        $('#mapId').remove();
        clusterGroup = null;
    });

    it("should disable cluster icon pointer events when spiderfied", function () {
        clusterGroup.fire('spiderfied', {
            cluster: cluster
        });

        expect(cluster._icon.style.pointerEvents).toBe('none');
    });

    it("should restore cluster icon pointer events when unspiderfied", function () {
        cluster._icon.style.pointerEvents = 'none';

        clusterGroup.fire('unspiderfied', {
            cluster: cluster
        });

        expect(cluster._icon.style.pointerEvents).toBe('');
    });

    it("should not affect other cluster icons", function () {
        otherCluster._icon.style.pointerEvents = 'auto';

        clusterGroup.fire('spiderfied', {
            cluster: cluster
        });

        expect(cluster._icon.style.pointerEvents).toBe('none');
        expect(otherCluster._icon.style.pointerEvents).toBe('auto');
    });

    it("should safely handle a cluster without an icon", function () {
        expect(function () {
            clusterGroup.fire('spiderfied', {
                cluster: {}
            });

            clusterGroup.fire('unspiderfied', {
                cluster: {}
            });
        }).not.toThrow();
    });

    it("should support repeated spiderfying and unspiderfying", function () {
        for (var i = 0; i < 3; i++) {
            clusterGroup.fire('spiderfied', {
                cluster: cluster
            });

            expect(cluster._icon.style.pointerEvents).toBe('none');

            clusterGroup.fire('unspiderfied', {
                cluster: cluster
            });

            expect(cluster._icon.style.pointerEvents).toBe('');
        }
    });
});
