/*
   Licensed to the Apache Software Foundation (ASF) under one or more
   contributor license agreements.  See the NOTICE file distributed with
   this work for additional information regarding copyright ownership.
   The ASF licenses this file to You under the Apache License, Version 2.0
   (the "License"); you may not use this file except in compliance with
   the License.  You may obtain a copy of the License at

       http://www.apache.org/licenses/LICENSE-2.0

   Unless required by applicable law or agreed to in writing, software
   distributed under the License is distributed on an "AS IS" BASIS,
   WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   See the License for the specific language governing permissions and
   limitations under the License.
*/
var showControllersOnly = false;
var seriesFilter = "";
var filtersOnlySampleSeries = true;

/*
 * Add header in statistics table to group metrics by category
 * format
 *
 */
function summaryTableHeader(header) {
    var newRow = header.insertRow(-1);
    newRow.className = "tablesorter-no-sort";
    var cell = document.createElement('th');
    cell.setAttribute("data-sorter", false);
    cell.colSpan = 1;
    cell.innerHTML = "Requests";
    newRow.appendChild(cell);

    cell = document.createElement('th');
    cell.setAttribute("data-sorter", false);
    cell.colSpan = 3;
    cell.innerHTML = "Executions";
    newRow.appendChild(cell);

    cell = document.createElement('th');
    cell.setAttribute("data-sorter", false);
    cell.colSpan = 7;
    cell.innerHTML = "Response Times (ms)";
    newRow.appendChild(cell);

    cell = document.createElement('th');
    cell.setAttribute("data-sorter", false);
    cell.colSpan = 1;
    cell.innerHTML = "Throughput";
    newRow.appendChild(cell);

    cell = document.createElement('th');
    cell.setAttribute("data-sorter", false);
    cell.colSpan = 2;
    cell.innerHTML = "Network (KB/sec)";
    newRow.appendChild(cell);
}

/*
 * Populates the table identified by id parameter with the specified data and
 * format
 *
 */
function createTable(table, info, formatter, defaultSorts, seriesIndex, headerCreator) {
    var tableRef = table[0];

    // Create header and populate it with data.titles array
    var header = tableRef.createTHead();

    // Call callback is available
    if(headerCreator) {
        headerCreator(header);
    }

    var newRow = header.insertRow(-1);
    for (var index = 0; index < info.titles.length; index++) {
        var cell = document.createElement('th');
        cell.innerHTML = info.titles[index];
        newRow.appendChild(cell);
    }

    var tBody;

    // Create overall body if defined
    if(info.overall){
        tBody = document.createElement('tbody');
        tBody.className = "tablesorter-no-sort";
        tableRef.appendChild(tBody);
        var newRow = tBody.insertRow(-1);
        var data = info.overall.data;
        for(var index=0;index < data.length; index++){
            var cell = newRow.insertCell(-1);
            cell.innerHTML = formatter ? formatter(index, data[index]): data[index];
        }
    }

    // Create regular body
    tBody = document.createElement('tbody');
    tableRef.appendChild(tBody);

    var regexp;
    if(seriesFilter) {
        regexp = new RegExp(seriesFilter, 'i');
    }
    // Populate body with data.items array
    for(var index=0; index < info.items.length; index++){
        var item = info.items[index];
        if((!regexp || filtersOnlySampleSeries && !info.supportsControllersDiscrimination || regexp.test(item.data[seriesIndex]))
                &&
                (!showControllersOnly || !info.supportsControllersDiscrimination || item.isController)){
            if(item.data.length > 0) {
                var newRow = tBody.insertRow(-1);
                for(var col=0; col < item.data.length; col++){
                    var cell = newRow.insertCell(-1);
                    cell.innerHTML = formatter ? formatter(col, item.data[col]) : item.data[col];
                }
            }
        }
    }

    // Add support of columns sort
    table.tablesorter({sortList : defaultSorts});
}

$(document).ready(function() {

    // Customize table sorter default options
    $.extend( $.tablesorter.defaults, {
        theme: 'blue',
        cssInfoBlock: "tablesorter-no-sort",
        widthFixed: true,
        widgets: ['zebra']
    });

    var data = {"OkPercent": 93.20626131402406, "KoPercent": 6.793738685975934};
    var dataset = [
        {
            "label" : "FAIL",
            "data" : data.KoPercent,
            "color" : "#FF6347"
        },
        {
            "label" : "PASS",
            "data" : data.OkPercent,
            "color" : "#9ACD32"
        }];
    $.plot($("#flot-requests-summary"), dataset, {
        series : {
            pie : {
                show : true,
                radius : 1,
                label : {
                    show : true,
                    radius : 3 / 4,
                    formatter : function(label, series) {
                        return '<div style="font-size:8pt;text-align:center;padding:2px;color:white;">'
                            + label
                            + '<br/>'
                            + Math.round10(series.percent, -2)
                            + '%</div>';
                    },
                    background : {
                        opacity : 0.5,
                        color : '#000'
                    }
                }
            }
        },
        legend : {
            show : true
        }
    });

    // Creates APDEX table
    createTable($("#apdexTable"), {"supportsControllersDiscrimination": true, "overall": {"data": [0.4867958683846236, 500, 1500, "Total"], "isController": false}, "titles": ["Apdex", "T (Toleration threshold)", "F (Frustration threshold)", "Label"], "items": [{"data": [0.8538538538538538, 500, 1500, "Obtener tipos subdepartamento"], "isController": false}, {"data": [0.5631313131313131, 500, 1500, "Obtener periodo academico [SELECT 1]"], "isController": false}, {"data": [0.16274309109518936, 500, 1500, "Obtener departamento/programa  [SELECT 2]"], "isController": false}, {"data": [0.534034034034034, 500, 1500, "Validar formacion integral"], "isController": false}, {"data": [0.0, 500, 1500, "Obtener programa de profesionalizacion [SELECT 3]"], "isController": false}, {"data": [0.0, 500, 1500, "Obtener carreras sin procesos"], "isController": false}, {"data": [0.2917771883289125, 500, 1500, "Obtener subdepartamento por id"], "isController": false}, {"data": [0.3495, 500, 1500, "Obtener última carrera"], "isController": false}, {"data": [0.01, 500, 1500, "Obtener encabezado inscripciones"], "isController": false}, {"data": [1.0, 500, 1500, "Obtener parametros desde token"], "isController": false}, {"data": [0.999, 500, 1500, "Iniciar sesión [POST]"], "isController": false}]}, function(index, item){
        switch(index){
            case 0:
                item = item.toFixed(3);
                break;
            case 1:
            case 2:
                item = formatDuration(item);
                break;
        }
        return item;
    }, [[0, 0]], 3);

    // Create statistics table
    createTable($("#statisticsTable"), {"supportsControllersDiscrimination": true, "overall": {"data": ["Total", 9391, 638, 6.793738685975934, 24040.17804280703, 10, 226529, 904.0, 142070.20000000065, 187599.19999999995, 218753.4, 31.180999877148654, 117.33576920195598, 12.934633978731775], "isController": false}, "titles": ["Label", "#Samples", "FAIL", "Error %", "Average", "Min", "Max", "Median", "90th pct", "95th pct", "99th pct", "Transactions/s", "Received", "Sent"], "items": [{"data": ["Obtener tipos subdepartamento", 999, 71, 7.107107107107107, 451.86686686686653, 179, 1821, 413.0, 715.0, 877.0, 1343.0, 183.9779005524862, 258.9000273365562, 72.02535105893186], "isController": false}, {"data": ["Obtener periodo academico [SELECT 1]", 990, 74, 7.474747474747475, 798.2454545454549, 185, 1818, 568.0, 1535.8, 1674.4499999999998, 1790.0, 223.0734565119423, 210.2885854410771, 104.53795699076161], "isController": false}, {"data": ["Obtener departamento/programa  [SELECT 2]", 977, 111, 11.361310133060389, 1487.0061412487212, 204, 2085, 1740.0, 1842.0, 1863.0, 1933.0, 265.0569723277265, 210.26323207745523, 130.18378238605536], "isController": false}, {"data": ["Validar formacion integral", 999, 110, 11.01101101101101, 807.177177177177, 311, 5170, 708.0, 1226.0, 1304.0, 2495.0, 104.99211770888071, 68.01914329348396, 47.982420848660006], "isController": false}, {"data": ["Obtener programa de profesionalizacion [SELECT 3]", 49, 49, 100.0, 1367.979591836735, 909, 1813, 1316.0, 1796.0, 1801.5, 1813.0, 18.154872174879586, 11.222689537791775, 8.047323661541313], "isController": false}, {"data": ["Obtener carreras sin procesos", 1000, 9, 0.9, 164310.92699999982, 17107, 226529, 175249.0, 217757.0, 221246.69999999998, 225684.55, 3.367252793136192, 15.161644312667942, 1.3413109514846218], "isController": false}, {"data": ["Obtener subdepartamento por id", 377, 89, 23.607427055702917, 1259.0636604774531, 527, 1863, 1293.0, 1788.0, 1819.1999999999998, 1831.8799999999999, 108.86514582731735, 125.42271648498412, 49.34728513933006], "isController": false}, {"data": ["Obtener última carrera", 1000, 110, 11.0, 7577.959000000001, 204, 204330, 1264.0, 2760.9, 31667.199999999997, 183837.99, 4.662178542789475, 4.4437937224931465, 1.913551117291088], "isController": false}, {"data": ["Obtener encabezado inscripciones", 1000, 15, 1.5, 49715.872999999934, 444, 222716, 5207.5, 174081.09999999998, 199895.7, 216229.89, 3.5637410728286127, 40.70397166692207, 1.4487860338769227], "isController": false}, {"data": ["Obtener parametros desde token", 1000, 0, 0.0, 16.261000000000006, 10, 136, 16.0, 18.0, 19.0, 24.0, 6.705199211468573, 90.4095535678365, 2.3697378853813245], "isController": false}, {"data": ["Iniciar sesión [POST]", 1000, 0, 0.0, 97.74100000000004, 75, 680, 93.0, 113.0, 120.0, 137.98000000000002, 6.675389175188913, 5.018927857400336, 2.2884785599016046], "isController": false}]}, function(index, item){
        switch(index){
            // Errors pct
            case 3:
                item = item.toFixed(2) + '%';
                break;
            // Mean
            case 4:
            // Mean
            case 7:
            // Median
            case 8:
            // Percentile 1
            case 9:
            // Percentile 2
            case 10:
            // Percentile 3
            case 11:
            // Throughput
            case 12:
            // Kbytes/s
            case 13:
            // Sent Kbytes/s
                item = item.toFixed(2);
                break;
        }
        return item;
    }, [[0, 0]], 0, summaryTableHeader);

    // Create error table
    createTable($("#errorsTable"), {"supportsControllersDiscrimination": false, "titles": ["Type of error", "Number of errors", "% in errors", "% in all samples"], "items": [{"data": ["401/NotAuthorized", 499, 78.21316614420063, 5.31359812586519], "isController": false}, {"data": ["500/Internal Server Error", 96, 15.047021943573668, 1.0222553508678522], "isController": false}, {"data": ["404/Not Found", 43, 6.739811912225705, 0.4578852092428921], "isController": false}]}, function(index, item){
        switch(index){
            case 2:
            case 3:
                item = item.toFixed(2) + '%';
                break;
        }
        return item;
    }, [[1, 1]]);

        // Create top5 errors by sampler
    createTable($("#top5ErrorsBySamplerTable"), {"supportsControllersDiscrimination": false, "overall": {"data": ["Total", 9391, 638, "401/NotAuthorized", 499, "500/Internal Server Error", 96, "404/Not Found", 43, "", "", "", ""], "isController": false}, "titles": ["Sample", "#Samples", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors"], "items": [{"data": ["Obtener tipos subdepartamento", 999, 71, "401/NotAuthorized", 71, "", "", "", "", "", "", "", ""], "isController": false}, {"data": ["Obtener periodo academico [SELECT 1]", 990, 74, "401/NotAuthorized", 71, "404/Not Found", 3, "", "", "", "", "", ""], "isController": false}, {"data": ["Obtener departamento/programa  [SELECT 2]", 977, 111, "401/NotAuthorized", 71, "404/Not Found", 40, "", "", "", "", "", ""], "isController": false}, {"data": ["Validar formacion integral", 999, 110, "401/NotAuthorized", 71, "500/Internal Server Error", 39, "", "", "", "", "", ""], "isController": false}, {"data": ["Obtener programa de profesionalizacion [SELECT 3]", 49, 49, "401/NotAuthorized", 49, "", "", "", "", "", "", "", ""], "isController": false}, {"data": ["Obtener carreras sin procesos", 1000, 9, "401/NotAuthorized", 9, "", "", "", "", "", "", "", ""], "isController": false}, {"data": ["Obtener subdepartamento por id", 377, 89, "401/NotAuthorized", 71, "500/Internal Server Error", 18, "", "", "", "", "", ""], "isController": false}, {"data": ["Obtener última carrera", 1000, 110, "401/NotAuthorized", 71, "500/Internal Server Error", 39, "", "", "", "", "", ""], "isController": false}, {"data": ["Obtener encabezado inscripciones", 1000, 15, "401/NotAuthorized", 15, "", "", "", "", "", "", "", ""], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}]}, function(index, item){
        return item;
    }, [[0, 0]], 0);

});
