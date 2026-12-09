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
$(document).ready(function() {

    $(".click-title").mouseenter( function(    e){
        e.preventDefault();
        this.style.cursor="pointer";
    });
    $(".click-title").mousedown( function(event){
        event.preventDefault();
    });

    // Ugly code while this script is shared among several pages
    try{
        refreshHitsPerSecond(true);
    } catch(e){}
    try{
        refreshResponseTimeOverTime(true);
    } catch(e){}
    try{
        refreshResponseTimePercentiles();
    } catch(e){}
});


var responseTimePercentilesInfos = {
        data: {"result": {"minY": 319.0, "minX": 0.0, "maxY": 1222.0, "series": [{"data": [[0.0, 319.0], [0.1, 319.0], [0.2, 319.0], [0.3, 319.0], [0.4, 319.0], [0.5, 325.0], [0.6, 325.0], [0.7, 325.0], [0.8, 325.0], [0.9, 325.0], [1.0, 329.0], [1.1, 329.0], [1.2, 329.0], [1.3, 329.0], [1.4, 329.0], [1.5, 330.0], [1.6, 330.0], [1.7, 330.0], [1.8, 330.0], [1.9, 330.0], [2.0, 330.0], [2.1, 330.0], [2.2, 330.0], [2.3, 330.0], [2.4, 330.0], [2.5, 330.0], [2.6, 330.0], [2.7, 330.0], [2.8, 330.0], [2.9, 330.0], [3.0, 330.0], [3.1, 330.0], [3.2, 330.0], [3.3, 330.0], [3.4, 330.0], [3.5, 330.0], [3.6, 330.0], [3.7, 330.0], [3.8, 330.0], [3.9, 330.0], [4.0, 331.0], [4.1, 331.0], [4.2, 331.0], [4.3, 331.0], [4.4, 331.0], [4.5, 331.0], [4.6, 331.0], [4.7, 331.0], [4.8, 331.0], [4.9, 331.0], [5.0, 331.0], [5.1, 331.0], [5.2, 331.0], [5.3, 331.0], [5.4, 331.0], [5.5, 332.0], [5.6, 332.0], [5.7, 332.0], [5.8, 332.0], [5.9, 332.0], [6.0, 332.0], [6.1, 332.0], [6.2, 332.0], [6.3, 332.0], [6.4, 332.0], [6.5, 333.0], [6.6, 333.0], [6.7, 333.0], [6.8, 333.0], [6.9, 333.0], [7.0, 333.0], [7.1, 333.0], [7.2, 333.0], [7.3, 333.0], [7.4, 333.0], [7.5, 333.0], [7.6, 333.0], [7.7, 333.0], [7.8, 333.0], [7.9, 333.0], [8.0, 334.0], [8.1, 334.0], [8.2, 334.0], [8.3, 334.0], [8.4, 334.0], [8.5, 334.0], [8.6, 334.0], [8.7, 334.0], [8.8, 334.0], [8.9, 334.0], [9.0, 335.0], [9.1, 335.0], [9.2, 335.0], [9.3, 335.0], [9.4, 335.0], [9.5, 335.0], [9.6, 335.0], [9.7, 335.0], [9.8, 335.0], [9.9, 335.0], [10.0, 336.0], [10.1, 336.0], [10.2, 336.0], [10.3, 336.0], [10.4, 336.0], [10.5, 337.0], [10.6, 337.0], [10.7, 337.0], [10.8, 337.0], [10.9, 337.0], [11.0, 337.0], [11.1, 337.0], [11.2, 337.0], [11.3, 337.0], [11.4, 337.0], [11.5, 337.0], [11.6, 337.0], [11.7, 337.0], [11.8, 337.0], [11.9, 337.0], [12.0, 338.0], [12.1, 338.0], [12.2, 338.0], [12.3, 338.0], [12.4, 338.0], [12.5, 338.0], [12.6, 338.0], [12.7, 338.0], [12.8, 338.0], [12.9, 338.0], [13.0, 338.0], [13.1, 338.0], [13.2, 338.0], [13.3, 338.0], [13.4, 338.0], [13.5, 339.0], [13.6, 339.0], [13.7, 339.0], [13.8, 339.0], [13.9, 339.0], [14.0, 340.0], [14.1, 340.0], [14.2, 340.0], [14.3, 340.0], [14.4, 340.0], [14.5, 340.0], [14.6, 340.0], [14.7, 340.0], [14.8, 340.0], [14.9, 340.0], [15.0, 340.0], [15.1, 340.0], [15.2, 340.0], [15.3, 340.0], [15.4, 340.0], [15.5, 340.0], [15.6, 340.0], [15.7, 340.0], [15.8, 340.0], [15.9, 340.0], [16.0, 341.0], [16.1, 341.0], [16.2, 341.0], [16.3, 341.0], [16.4, 341.0], [16.5, 342.0], [16.6, 342.0], [16.7, 342.0], [16.8, 342.0], [16.9, 342.0], [17.0, 342.0], [17.1, 342.0], [17.2, 342.0], [17.3, 342.0], [17.4, 342.0], [17.5, 343.0], [17.6, 343.0], [17.7, 343.0], [17.8, 343.0], [17.9, 343.0], [18.0, 344.0], [18.1, 344.0], [18.2, 344.0], [18.3, 344.0], [18.4, 344.0], [18.5, 345.0], [18.6, 345.0], [18.7, 345.0], [18.8, 345.0], [18.9, 345.0], [19.0, 345.0], [19.1, 345.0], [19.2, 345.0], [19.3, 345.0], [19.4, 345.0], [19.5, 346.0], [19.6, 346.0], [19.7, 346.0], [19.8, 346.0], [19.9, 346.0], [20.0, 346.0], [20.1, 346.0], [20.2, 346.0], [20.3, 346.0], [20.4, 346.0], [20.5, 347.0], [20.6, 347.0], [20.7, 347.0], [20.8, 347.0], [20.9, 347.0], [21.0, 347.0], [21.1, 347.0], [21.2, 347.0], [21.3, 347.0], [21.4, 347.0], [21.5, 347.0], [21.6, 347.0], [21.7, 347.0], [21.8, 347.0], [21.9, 347.0], [22.0, 348.0], [22.1, 348.0], [22.2, 348.0], [22.3, 348.0], [22.4, 348.0], [22.5, 348.0], [22.6, 348.0], [22.7, 348.0], [22.8, 348.0], [22.9, 348.0], [23.0, 348.0], [23.1, 348.0], [23.2, 348.0], [23.3, 348.0], [23.4, 348.0], [23.5, 348.0], [23.6, 348.0], [23.7, 348.0], [23.8, 348.0], [23.9, 348.0], [24.0, 348.0], [24.1, 348.0], [24.2, 348.0], [24.3, 348.0], [24.4, 348.0], [24.5, 349.0], [24.6, 349.0], [24.7, 349.0], [24.8, 349.0], [24.9, 349.0], [25.0, 349.0], [25.1, 349.0], [25.2, 349.0], [25.3, 349.0], [25.4, 349.0], [25.5, 349.0], [25.6, 349.0], [25.7, 349.0], [25.8, 349.0], [25.9, 349.0], [26.0, 351.0], [26.1, 351.0], [26.2, 351.0], [26.3, 351.0], [26.4, 351.0], [26.5, 351.0], [26.6, 351.0], [26.7, 351.0], [26.8, 351.0], [26.9, 351.0], [27.0, 352.0], [27.1, 352.0], [27.2, 352.0], [27.3, 352.0], [27.4, 352.0], [27.5, 353.0], [27.6, 353.0], [27.7, 353.0], [27.8, 353.0], [27.9, 353.0], [28.0, 354.0], [28.1, 354.0], [28.2, 354.0], [28.3, 354.0], [28.4, 354.0], [28.5, 354.0], [28.6, 354.0], [28.7, 354.0], [28.8, 354.0], [28.9, 354.0], [29.0, 354.0], [29.1, 354.0], [29.2, 354.0], [29.3, 354.0], [29.4, 354.0], [29.5, 355.0], [29.6, 355.0], [29.7, 355.0], [29.8, 355.0], [29.9, 355.0], [30.0, 356.0], [30.1, 356.0], [30.2, 356.0], [30.3, 356.0], [30.4, 356.0], [30.5, 357.0], [30.6, 357.0], [30.7, 357.0], [30.8, 357.0], [30.9, 357.0], [31.0, 357.0], [31.1, 357.0], [31.2, 357.0], [31.3, 357.0], [31.4, 357.0], [31.5, 358.0], [31.6, 358.0], [31.7, 358.0], [31.8, 358.0], [31.9, 358.0], [32.0, 358.0], [32.1, 358.0], [32.2, 358.0], [32.3, 358.0], [32.4, 358.0], [32.5, 360.0], [32.6, 360.0], [32.7, 360.0], [32.8, 360.0], [32.9, 360.0], [33.0, 360.0], [33.1, 360.0], [33.2, 360.0], [33.3, 360.0], [33.4, 360.0], [33.5, 361.0], [33.6, 361.0], [33.7, 361.0], [33.8, 361.0], [33.9, 361.0], [34.0, 362.0], [34.1, 362.0], [34.2, 362.0], [34.3, 362.0], [34.4, 362.0], [34.5, 364.0], [34.6, 364.0], [34.7, 364.0], [34.8, 364.0], [34.9, 364.0], [35.0, 365.0], [35.1, 365.0], [35.2, 365.0], [35.3, 365.0], [35.4, 365.0], [35.5, 366.0], [35.6, 366.0], [35.7, 366.0], [35.8, 366.0], [35.9, 366.0], [36.0, 366.0], [36.1, 366.0], [36.2, 366.0], [36.3, 366.0], [36.4, 366.0], [36.5, 366.0], [36.6, 366.0], [36.7, 366.0], [36.8, 366.0], [36.9, 366.0], [37.0, 366.0], [37.1, 366.0], [37.2, 366.0], [37.3, 366.0], [37.4, 366.0], [37.5, 367.0], [37.6, 367.0], [37.7, 367.0], [37.8, 367.0], [37.9, 367.0], [38.0, 368.0], [38.1, 368.0], [38.2, 368.0], [38.3, 368.0], [38.4, 368.0], [38.5, 369.0], [38.6, 369.0], [38.7, 369.0], [38.8, 369.0], [38.9, 369.0], [39.0, 369.0], [39.1, 369.0], [39.2, 369.0], [39.3, 369.0], [39.4, 369.0], [39.5, 370.0], [39.6, 370.0], [39.7, 370.0], [39.8, 370.0], [39.9, 370.0], [40.0, 372.0], [40.1, 372.0], [40.2, 372.0], [40.3, 372.0], [40.4, 372.0], [40.5, 372.0], [40.6, 372.0], [40.7, 372.0], [40.8, 372.0], [40.9, 372.0], [41.0, 383.0], [41.1, 383.0], [41.2, 383.0], [41.3, 383.0], [41.4, 383.0], [41.5, 383.0], [41.6, 383.0], [41.7, 383.0], [41.8, 383.0], [41.9, 383.0], [42.0, 384.0], [42.1, 384.0], [42.2, 384.0], [42.3, 384.0], [42.4, 384.0], [42.5, 384.0], [42.6, 384.0], [42.7, 384.0], [42.8, 384.0], [42.9, 384.0], [43.0, 385.0], [43.1, 385.0], [43.2, 385.0], [43.3, 385.0], [43.4, 385.0], [43.5, 386.0], [43.6, 386.0], [43.7, 386.0], [43.8, 386.0], [43.9, 386.0], [44.0, 386.0], [44.1, 386.0], [44.2, 386.0], [44.3, 386.0], [44.4, 386.0], [44.5, 386.0], [44.6, 386.0], [44.7, 386.0], [44.8, 386.0], [44.9, 386.0], [45.0, 389.0], [45.1, 389.0], [45.2, 389.0], [45.3, 389.0], [45.4, 389.0], [45.5, 391.0], [45.6, 391.0], [45.7, 391.0], [45.8, 391.0], [45.9, 391.0], [46.0, 392.0], [46.1, 392.0], [46.2, 392.0], [46.3, 392.0], [46.4, 392.0], [46.5, 394.0], [46.6, 394.0], [46.7, 394.0], [46.8, 394.0], [46.9, 394.0], [47.0, 395.0], [47.1, 395.0], [47.2, 395.0], [47.3, 395.0], [47.4, 395.0], [47.5, 395.0], [47.6, 395.0], [47.7, 395.0], [47.8, 395.0], [47.9, 395.0], [48.0, 395.0], [48.1, 395.0], [48.2, 395.0], [48.3, 395.0], [48.4, 395.0], [48.5, 398.0], [48.6, 398.0], [48.7, 398.0], [48.8, 398.0], [48.9, 398.0], [49.0, 398.0], [49.1, 398.0], [49.2, 398.0], [49.3, 398.0], [49.4, 398.0], [49.5, 399.0], [49.6, 399.0], [49.7, 399.0], [49.8, 399.0], [49.9, 399.0], [50.0, 399.0], [50.1, 399.0], [50.2, 399.0], [50.3, 399.0], [50.4, 399.0], [50.5, 399.0], [50.6, 399.0], [50.7, 399.0], [50.8, 399.0], [50.9, 399.0], [51.0, 400.0], [51.1, 400.0], [51.2, 400.0], [51.3, 400.0], [51.4, 400.0], [51.5, 401.0], [51.6, 401.0], [51.7, 401.0], [51.8, 401.0], [51.9, 401.0], [52.0, 402.0], [52.1, 402.0], [52.2, 402.0], [52.3, 402.0], [52.4, 402.0], [52.5, 403.0], [52.6, 403.0], [52.7, 403.0], [52.8, 403.0], [52.9, 403.0], [53.0, 403.0], [53.1, 403.0], [53.2, 403.0], [53.3, 403.0], [53.4, 403.0], [53.5, 403.0], [53.6, 403.0], [53.7, 403.0], [53.8, 403.0], [53.9, 403.0], [54.0, 403.0], [54.1, 403.0], [54.2, 403.0], [54.3, 403.0], [54.4, 403.0], [54.5, 405.0], [54.6, 405.0], [54.7, 405.0], [54.8, 405.0], [54.9, 405.0], [55.0, 406.0], [55.1, 406.0], [55.2, 406.0], [55.3, 406.0], [55.4, 406.0], [55.5, 406.0], [55.6, 406.0], [55.7, 406.0], [55.8, 406.0], [55.9, 406.0], [56.0, 407.0], [56.1, 407.0], [56.2, 407.0], [56.3, 407.0], [56.4, 407.0], [56.5, 407.0], [56.6, 407.0], [56.7, 407.0], [56.8, 407.0], [56.9, 407.0], [57.0, 409.0], [57.1, 409.0], [57.2, 409.0], [57.3, 409.0], [57.4, 409.0], [57.5, 411.0], [57.6, 411.0], [57.7, 411.0], [57.8, 411.0], [57.9, 411.0], [58.0, 411.0], [58.1, 411.0], [58.2, 411.0], [58.3, 411.0], [58.4, 411.0], [58.5, 415.0], [58.6, 415.0], [58.7, 415.0], [58.8, 415.0], [58.9, 415.0], [59.0, 416.0], [59.1, 416.0], [59.2, 416.0], [59.3, 416.0], [59.4, 416.0], [59.5, 417.0], [59.6, 417.0], [59.7, 417.0], [59.8, 417.0], [59.9, 417.0], [60.0, 417.0], [60.1, 417.0], [60.2, 417.0], [60.3, 417.0], [60.4, 417.0], [60.5, 419.0], [60.6, 419.0], [60.7, 419.0], [60.8, 419.0], [60.9, 419.0], [61.0, 420.0], [61.1, 420.0], [61.2, 420.0], [61.3, 420.0], [61.4, 420.0], [61.5, 421.0], [61.6, 421.0], [61.7, 421.0], [61.8, 421.0], [61.9, 421.0], [62.0, 422.0], [62.1, 422.0], [62.2, 422.0], [62.3, 422.0], [62.4, 422.0], [62.5, 422.0], [62.6, 422.0], [62.7, 422.0], [62.8, 422.0], [62.9, 422.0], [63.0, 423.0], [63.1, 423.0], [63.2, 423.0], [63.3, 423.0], [63.4, 423.0], [63.5, 424.0], [63.6, 424.0], [63.7, 424.0], [63.8, 424.0], [63.9, 424.0], [64.0, 428.0], [64.1, 428.0], [64.2, 428.0], [64.3, 428.0], [64.4, 428.0], [64.5, 430.0], [64.6, 430.0], [64.7, 430.0], [64.8, 430.0], [64.9, 430.0], [65.0, 436.0], [65.1, 436.0], [65.2, 436.0], [65.3, 436.0], [65.4, 436.0], [65.5, 437.0], [65.6, 437.0], [65.7, 437.0], [65.8, 437.0], [65.9, 437.0], [66.0, 438.0], [66.1, 438.0], [66.2, 438.0], [66.3, 438.0], [66.4, 438.0], [66.5, 439.0], [66.6, 439.0], [66.7, 439.0], [66.8, 439.0], [66.9, 439.0], [67.0, 439.0], [67.1, 439.0], [67.2, 439.0], [67.3, 439.0], [67.4, 439.0], [67.5, 440.0], [67.6, 440.0], [67.7, 440.0], [67.8, 440.0], [67.9, 440.0], [68.0, 442.0], [68.1, 442.0], [68.2, 442.0], [68.3, 442.0], [68.4, 442.0], [68.5, 442.0], [68.6, 442.0], [68.7, 442.0], [68.8, 442.0], [68.9, 442.0], [69.0, 443.0], [69.1, 443.0], [69.2, 443.0], [69.3, 443.0], [69.4, 443.0], [69.5, 443.0], [69.6, 443.0], [69.7, 443.0], [69.8, 443.0], [69.9, 443.0], [70.0, 445.0], [70.1, 445.0], [70.2, 445.0], [70.3, 445.0], [70.4, 445.0], [70.5, 446.0], [70.6, 446.0], [70.7, 446.0], [70.8, 446.0], [70.9, 446.0], [71.0, 454.0], [71.1, 454.0], [71.2, 454.0], [71.3, 454.0], [71.4, 454.0], [71.5, 456.0], [71.6, 456.0], [71.7, 456.0], [71.8, 456.0], [71.9, 456.0], [72.0, 456.0], [72.1, 456.0], [72.2, 456.0], [72.3, 456.0], [72.4, 456.0], [72.5, 457.0], [72.6, 457.0], [72.7, 457.0], [72.8, 457.0], [72.9, 457.0], [73.0, 461.0], [73.1, 461.0], [73.2, 461.0], [73.3, 461.0], [73.4, 461.0], [73.5, 467.0], [73.6, 467.0], [73.7, 467.0], [73.8, 467.0], [73.9, 467.0], [74.0, 470.0], [74.1, 470.0], [74.2, 470.0], [74.3, 470.0], [74.4, 470.0], [74.5, 472.0], [74.6, 472.0], [74.7, 472.0], [74.8, 472.0], [74.9, 472.0], [75.0, 473.0], [75.1, 473.0], [75.2, 473.0], [75.3, 473.0], [75.4, 473.0], [75.5, 478.0], [75.6, 478.0], [75.7, 478.0], [75.8, 478.0], [75.9, 478.0], [76.0, 484.0], [76.1, 484.0], [76.2, 484.0], [76.3, 484.0], [76.4, 484.0], [76.5, 484.0], [76.6, 484.0], [76.7, 484.0], [76.8, 484.0], [76.9, 484.0], [77.0, 487.0], [77.1, 487.0], [77.2, 487.0], [77.3, 487.0], [77.4, 487.0], [77.5, 488.0], [77.6, 488.0], [77.7, 488.0], [77.8, 488.0], [77.9, 488.0], [78.0, 490.0], [78.1, 490.0], [78.2, 490.0], [78.3, 490.0], [78.4, 490.0], [78.5, 497.0], [78.6, 497.0], [78.7, 497.0], [78.8, 497.0], [78.9, 497.0], [79.0, 507.0], [79.1, 507.0], [79.2, 507.0], [79.3, 507.0], [79.4, 507.0], [79.5, 520.0], [79.6, 520.0], [79.7, 520.0], [79.8, 520.0], [79.9, 520.0], [80.0, 527.0], [80.1, 527.0], [80.2, 527.0], [80.3, 527.0], [80.4, 527.0], [80.5, 529.0], [80.6, 529.0], [80.7, 529.0], [80.8, 529.0], [80.9, 529.0], [81.0, 529.0], [81.1, 529.0], [81.2, 529.0], [81.3, 529.0], [81.4, 529.0], [81.5, 530.0], [81.6, 530.0], [81.7, 530.0], [81.8, 530.0], [81.9, 530.0], [82.0, 530.0], [82.1, 530.0], [82.2, 530.0], [82.3, 530.0], [82.4, 530.0], [82.5, 538.0], [82.6, 538.0], [82.7, 538.0], [82.8, 538.0], [82.9, 538.0], [83.0, 539.0], [83.1, 539.0], [83.2, 539.0], [83.3, 539.0], [83.4, 539.0], [83.5, 546.0], [83.6, 546.0], [83.7, 546.0], [83.8, 546.0], [83.9, 546.0], [84.0, 565.0], [84.1, 565.0], [84.2, 565.0], [84.3, 565.0], [84.4, 565.0], [84.5, 567.0], [84.6, 567.0], [84.7, 567.0], [84.8, 567.0], [84.9, 567.0], [85.0, 567.0], [85.1, 567.0], [85.2, 567.0], [85.3, 567.0], [85.4, 567.0], [85.5, 567.0], [85.6, 567.0], [85.7, 567.0], [85.8, 567.0], [85.9, 567.0], [86.0, 568.0], [86.1, 568.0], [86.2, 568.0], [86.3, 568.0], [86.4, 568.0], [86.5, 570.0], [86.6, 570.0], [86.7, 570.0], [86.8, 570.0], [86.9, 570.0], [87.0, 578.0], [87.1, 578.0], [87.2, 578.0], [87.3, 578.0], [87.4, 578.0], [87.5, 582.0], [87.6, 582.0], [87.7, 582.0], [87.8, 582.0], [87.9, 582.0], [88.0, 586.0], [88.1, 586.0], [88.2, 586.0], [88.3, 586.0], [88.4, 586.0], [88.5, 587.0], [88.6, 587.0], [88.7, 587.0], [88.8, 587.0], [88.9, 587.0], [89.0, 588.0], [89.1, 588.0], [89.2, 588.0], [89.3, 588.0], [89.4, 588.0], [89.5, 589.0], [89.6, 589.0], [89.7, 589.0], [89.8, 589.0], [89.9, 589.0], [90.0, 593.0], [90.1, 593.0], [90.2, 593.0], [90.3, 593.0], [90.4, 593.0], [90.5, 613.0], [90.6, 613.0], [90.7, 613.0], [90.8, 613.0], [90.9, 613.0], [91.0, 613.0], [91.1, 613.0], [91.2, 613.0], [91.3, 613.0], [91.4, 613.0], [91.5, 634.0], [91.6, 634.0], [91.7, 634.0], [91.8, 634.0], [91.9, 634.0], [92.0, 645.0], [92.1, 645.0], [92.2, 645.0], [92.3, 645.0], [92.4, 645.0], [92.5, 659.0], [92.6, 659.0], [92.7, 659.0], [92.8, 659.0], [92.9, 659.0], [93.0, 695.0], [93.1, 695.0], [93.2, 695.0], [93.3, 695.0], [93.4, 695.0], [93.5, 704.0], [93.6, 704.0], [93.7, 704.0], [93.8, 704.0], [93.9, 704.0], [94.0, 705.0], [94.1, 705.0], [94.2, 705.0], [94.3, 705.0], [94.4, 705.0], [94.5, 717.0], [94.6, 717.0], [94.7, 717.0], [94.8, 717.0], [94.9, 717.0], [95.0, 724.0], [95.1, 724.0], [95.2, 724.0], [95.3, 724.0], [95.4, 724.0], [95.5, 725.0], [95.6, 725.0], [95.7, 725.0], [95.8, 725.0], [95.9, 725.0], [96.0, 743.0], [96.1, 743.0], [96.2, 743.0], [96.3, 743.0], [96.4, 743.0], [96.5, 767.0], [96.6, 767.0], [96.7, 767.0], [96.8, 767.0], [96.9, 767.0], [97.0, 799.0], [97.1, 799.0], [97.2, 799.0], [97.3, 799.0], [97.4, 799.0], [97.5, 836.0], [97.6, 836.0], [97.7, 836.0], [97.8, 836.0], [97.9, 836.0], [98.0, 882.0], [98.1, 882.0], [98.2, 882.0], [98.3, 882.0], [98.4, 882.0], [98.5, 982.0], [98.6, 982.0], [98.7, 982.0], [98.8, 982.0], [98.9, 982.0], [99.0, 1157.0], [99.1, 1157.0], [99.2, 1157.0], [99.3, 1157.0], [99.4, 1157.0], [99.5, 1222.0], [99.6, 1222.0], [99.7, 1222.0], [99.8, 1222.0], [99.9, 1222.0]], "isOverall": false, "label": "GET /availabilities", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 100.0, "title": "Response Time Percentiles"}},
        getOptions: function() {
            return {
                series: {
                    points: { show: false }
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimePercentiles'
                },
                xaxis: {
                    tickDecimals: 1,
                    axisLabel: "Percentiles",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Percentile value in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : %x.2 percentile was %y ms"
                },
                selection: { mode: "xy" },
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimePercentiles"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimesPercentiles"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimesPercentiles"), dataset, prepareOverviewOptions(options));
        }
};

/**
 * @param elementId Id of element where we display message
 */
function setEmptyGraph(elementId) {
    $(function() {
        $(elementId).text("No graph series with filter="+seriesFilter);
    });
}

// Response times percentiles
function refreshResponseTimePercentiles() {
    var infos = responseTimePercentilesInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimePercentiles");
        return;
    }
    if (isGraph($("#flotResponseTimesPercentiles"))){
        infos.createGraph();
    } else {
        var choiceContainer = $("#choicesResponseTimePercentiles");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimesPercentiles", "#overviewResponseTimesPercentiles");
        $('#bodyResponseTimePercentiles .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var responseTimeDistributionInfos = {
        data: {"result": {"minY": 1.0, "minX": 300.0, "maxY": 102.0, "series": [{"data": [[1100.0, 1.0], [300.0, 102.0], [600.0, 6.0], [1200.0, 1.0], [700.0, 8.0], [400.0, 56.0], [800.0, 2.0], [900.0, 1.0], [500.0, 23.0]], "isOverall": false, "label": "GET /availabilities", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 100, "maxX": 1200.0, "title": "Response Time Distribution"}},
        getOptions: function() {
            var granularity = this.data.result.granularity;
            return {
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimeDistribution'
                },
                xaxis:{
                    axisLabel: "Response times in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of responses",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                bars : {
                    show: true,
                    barWidth: this.data.result.granularity
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: function(label, xval, yval, flotItem){
                        return yval + " responses for " + label + " were between " + xval + " and " + (xval + granularity) + " ms";
                    }
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimeDistribution"), prepareData(data.result.series, $("#choicesResponseTimeDistribution")), options);
        }

};

// Response time distribution
function refreshResponseTimeDistribution() {
    var infos = responseTimeDistributionInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimeDistribution");
        return;
    }
    if (isGraph($("#flotResponseTimeDistribution"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimeDistribution");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        $('#footerResponseTimeDistribution .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var syntheticResponseTimeDistributionInfos = {
        data: {"result": {"minY": 42.0, "minX": 0.0, "ticks": [[0, "Requests having \nresponse time <= 500ms"], [1, "Requests having \nresponse time > 500ms and <= 1,500ms"], [2, "Requests having \nresponse time > 1,500ms"], [3, "Requests in error"]], "maxY": 158.0, "series": [{"data": [[0.0, 158.0]], "color": "#9ACD32", "isOverall": false, "label": "Requests having \nresponse time <= 500ms", "isController": false}, {"data": [[1.0, 42.0]], "color": "yellow", "isOverall": false, "label": "Requests having \nresponse time > 500ms and <= 1,500ms", "isController": false}, {"data": [], "color": "orange", "isOverall": false, "label": "Requests having \nresponse time > 1,500ms", "isController": false}, {"data": [], "color": "#FF6347", "isOverall": false, "label": "Requests in error", "isController": false}], "supportsControllersDiscrimination": false, "maxX": 1.0, "title": "Synthetic Response Times Distribution"}},
        getOptions: function() {
            return {
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendSyntheticResponseTimeDistribution'
                },
                xaxis:{
                    axisLabel: "Response times ranges",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                    tickLength:0,
                    min:-0.5,
                    max:3.5
                },
                yaxis: {
                    axisLabel: "Number of responses",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                bars : {
                    show: true,
                    align: "center",
                    barWidth: 0.25,
                    fill:.75
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: function(label, xval, yval, flotItem){
                        return yval + " " + label;
                    }
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var options = this.getOptions();
            prepareOptions(options, data);
            options.xaxis.ticks = data.result.ticks;
            $.plot($("#flotSyntheticResponseTimeDistribution"), prepareData(data.result.series, $("#choicesSyntheticResponseTimeDistribution")), options);
        }

};

// Response time distribution
function refreshSyntheticResponseTimeDistribution() {
    var infos = syntheticResponseTimeDistributionInfos;
    prepareSeries(infos.data, true);
    if (isGraph($("#flotSyntheticResponseTimeDistribution"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesSyntheticResponseTimeDistribution");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        $('#footerSyntheticResponseTimeDistribution .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var activeThreadsOverTimeInfos = {
        data: {"result": {"minY": 11.569999999999997, "minX": 1.7968257E12, "maxY": 11.569999999999997, "series": [{"data": [[1.7968257E12, 11.569999999999997]], "isOverall": false, "label": "20 nguoi dung x 10 vong", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.7968257E12, "title": "Active Threads Over Time"}},
        getOptions: function() {
            return {
                series: {
                    stack: true,
                    lines: {
                        show: true,
                        fill: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of active threads",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 6,
                    show: true,
                    container: '#legendActiveThreadsOverTime'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                selection: {
                    mode: 'xy'
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : At %x there were %y active threads"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesActiveThreadsOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotActiveThreadsOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewActiveThreadsOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Active Threads Over Time
function refreshActiveThreadsOverTime(fixTimestamps) {
    var infos = activeThreadsOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 25200000);
    }
    if(isGraph($("#flotActiveThreadsOverTime"))) {
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesActiveThreadsOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotActiveThreadsOverTime", "#overviewActiveThreadsOverTime");
        $('#footerActiveThreadsOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var timeVsThreadsInfos = {
        data: {"result": {"minY": 319.0, "minX": 1.0, "maxY": 575.6666666666667, "series": [{"data": [[8.0, 342.83333333333337], [2.0, 319.0], [9.0, 355.2083333333333], [10.0, 369.72727272727275], [11.0, 376.7272727272727], [3.0, 372.3333333333333], [12.0, 409.3], [13.0, 468.608695652174], [14.0, 478.75], [15.0, 547.0851063829788], [4.0, 333.75], [16.0, 575.6666666666667], [1.0, 325.0], [17.0, 456.25], [5.0, 332.0], [6.0, 334.8333333333333], [7.0, 336.5]], "isOverall": false, "label": "GET /availabilities", "isController": false}, {"data": [[11.569999999999997, 441.46]], "isOverall": false, "label": "GET /availabilities-Aggregated", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 17.0, "title": "Time VS Threads"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    axisLabel: "Number of active threads",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response times in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: { noColumns: 2,show: true, container: '#legendTimeVsThreads' },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s: At %x.2 active threads, Average response time was %y.2 ms"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesTimeVsThreads"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotTimesVsThreads"), dataset, options);
            // setup overview
            $.plot($("#overviewTimesVsThreads"), dataset, prepareOverviewOptions(options));
        }
};

// Time vs threads
function refreshTimeVsThreads(){
    var infos = timeVsThreadsInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyTimeVsThreads");
        return;
    }
    if(isGraph($("#flotTimesVsThreads"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTimeVsThreads");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTimesVsThreads", "#overviewTimesVsThreads");
        $('#footerTimeVsThreads .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var bytesThroughputOverTimeInfos = {
        data : {"result": {"minY": 780.0, "minX": 1.7968257E12, "maxY": 4560.333333333333, "series": [{"data": [[1.7968257E12, 4560.333333333333]], "isOverall": false, "label": "Bytes received per second", "isController": false}, {"data": [[1.7968257E12, 780.0]], "isOverall": false, "label": "Bytes sent per second", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.7968257E12, "title": "Bytes Throughput Over Time"}},
        getOptions : function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity) ,
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Bytes / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendBytesThroughputOverTime'
                },
                selection: {
                    mode: "xy"
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y"
                }
            };
        },
        createGraph : function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesBytesThroughputOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotBytesThroughputOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewBytesThroughputOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Bytes throughput Over Time
function refreshBytesThroughputOverTime(fixTimestamps) {
    var infos = bytesThroughputOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 25200000);
    }
    if(isGraph($("#flotBytesThroughputOverTime"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesBytesThroughputOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotBytesThroughputOverTime", "#overviewBytesThroughputOverTime");
        $('#footerBytesThroughputOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var responseTimesOverTimeInfos = {
        data: {"result": {"minY": 441.46, "minX": 1.7968257E12, "maxY": 441.46, "series": [{"data": [[1.7968257E12, 441.46]], "isOverall": false, "label": "GET /availabilities", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.7968257E12, "title": "Response Time Over Time"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average response time was %y ms"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Response Times Over Time
function refreshResponseTimeOverTime(fixTimestamps) {
    var infos = responseTimesOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimeOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 25200000);
    }
    if(isGraph($("#flotResponseTimesOverTime"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimesOverTime", "#overviewResponseTimesOverTime");
        $('#footerResponseTimesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var latenciesOverTimeInfos = {
        data: {"result": {"minY": 441.345, "minX": 1.7968257E12, "maxY": 441.345, "series": [{"data": [[1.7968257E12, 441.345]], "isOverall": false, "label": "GET /availabilities", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.7968257E12, "title": "Latencies Over Time"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response latencies in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendLatenciesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average latency was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesLatenciesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotLatenciesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewLatenciesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Latencies Over Time
function refreshLatenciesOverTime(fixTimestamps) {
    var infos = latenciesOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyLatenciesOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 25200000);
    }
    if(isGraph($("#flotLatenciesOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesLatenciesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotLatenciesOverTime", "#overviewLatenciesOverTime");
        $('#footerLatenciesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var connectTimeOverTimeInfos = {
        data: {"result": {"minY": 0.47500000000000014, "minX": 1.7968257E12, "maxY": 0.47500000000000014, "series": [{"data": [[1.7968257E12, 0.47500000000000014]], "isOverall": false, "label": "GET /availabilities", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.7968257E12, "title": "Connect Time Over Time"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getConnectTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average Connect Time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendConnectTimeOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average connect time was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesConnectTimeOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotConnectTimeOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewConnectTimeOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Connect Time Over Time
function refreshConnectTimeOverTime(fixTimestamps) {
    var infos = connectTimeOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyConnectTimeOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 25200000);
    }
    if(isGraph($("#flotConnectTimeOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesConnectTimeOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotConnectTimeOverTime", "#overviewConnectTimeOverTime");
        $('#footerConnectTimeOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var responseTimePercentilesOverTimeInfos = {
        data: {"result": {"minY": 319.0, "minX": 1.7968257E12, "maxY": 1222.0, "series": [{"data": [[1.7968257E12, 1222.0]], "isOverall": false, "label": "Max", "isController": false}, {"data": [[1.7968257E12, 319.0]], "isOverall": false, "label": "Min", "isController": false}, {"data": [[1.7968257E12, 592.6]], "isOverall": false, "label": "90th percentile", "isController": false}, {"data": [[1.7968257E12, 1155.2500000000016]], "isOverall": false, "label": "99th percentile", "isController": false}, {"data": [[1.7968257E12, 399.0]], "isOverall": false, "label": "Median", "isController": false}, {"data": [[1.7968257E12, 723.6499999999999]], "isOverall": false, "label": "95th percentile", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.7968257E12, "title": "Response Time Percentiles Over Time (successful requests only)"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true,
                        fill: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Response Time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimePercentilesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Response time was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimePercentilesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimePercentilesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimePercentilesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Response Time Percentiles Over Time
function refreshResponseTimePercentilesOverTime(fixTimestamps) {
    var infos = responseTimePercentilesOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 25200000);
    }
    if(isGraph($("#flotResponseTimePercentilesOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesResponseTimePercentilesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimePercentilesOverTime", "#overviewResponseTimePercentilesOverTime");
        $('#footerResponseTimePercentilesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var responseTimeVsRequestInfos = {
    data: {"result": {"minY": 334.0, "minX": 5.0, "maxY": 546.0, "series": [{"data": [[33.0, 421.0], [18.0, 335.5], [5.0, 340.0], [11.0, 334.0], [24.0, 366.0], [26.0, 368.5], [28.0, 464.0], [29.0, 546.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 33.0, "title": "Response Time Vs Request"}},
    getOptions: function() {
        return {
            series: {
                lines: {
                    show: false
                },
                points: {
                    show: true
                }
            },
            xaxis: {
                axisLabel: "Global number of requests per second",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            yaxis: {
                axisLabel: "Median Response Time in ms",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            legend: {
                noColumns: 2,
                show: true,
                container: '#legendResponseTimeVsRequest'
            },
            selection: {
                mode: 'xy'
            },
            grid: {
                hoverable: true // IMPORTANT! this is needed for tooltip to work
            },
            tooltip: true,
            tooltipOpts: {
                content: "%s : Median response time at %x req/s was %y ms"
            },
            colors: ["#9ACD32", "#FF6347"]
        };
    },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesResponseTimeVsRequest"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotResponseTimeVsRequest"), dataset, options);
        // setup overview
        $.plot($("#overviewResponseTimeVsRequest"), dataset, prepareOverviewOptions(options));

    }
};

// Response Time vs Request
function refreshResponseTimeVsRequest() {
    var infos = responseTimeVsRequestInfos;
    prepareSeries(infos.data);
    if (isGraph($("#flotResponseTimeVsRequest"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimeVsRequest");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimeVsRequest", "#overviewResponseTimeVsRequest");
        $('#footerResponseRimeVsRequest .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var latenciesVsRequestInfos = {
    data: {"result": {"minY": 334.0, "minX": 5.0, "maxY": 545.0, "series": [{"data": [[33.0, 421.0], [18.0, 335.5], [5.0, 340.0], [11.0, 334.0], [24.0, 366.0], [26.0, 368.5], [28.0, 464.0], [29.0, 545.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 33.0, "title": "Latencies Vs Request"}},
    getOptions: function() {
        return{
            series: {
                lines: {
                    show: false
                },
                points: {
                    show: true
                }
            },
            xaxis: {
                axisLabel: "Global number of requests per second",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            yaxis: {
                axisLabel: "Median Latency in ms",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            legend: { noColumns: 2,show: true, container: '#legendLatencyVsRequest' },
            selection: {
                mode: 'xy'
            },
            grid: {
                hoverable: true // IMPORTANT! this is needed for tooltip to work
            },
            tooltip: true,
            tooltipOpts: {
                content: "%s : Median Latency time at %x req/s was %y ms"
            },
            colors: ["#9ACD32", "#FF6347"]
        };
    },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesLatencyVsRequest"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotLatenciesVsRequest"), dataset, options);
        // setup overview
        $.plot($("#overviewLatenciesVsRequest"), dataset, prepareOverviewOptions(options));
    }
};

// Latencies vs Request
function refreshLatenciesVsRequest() {
        var infos = latenciesVsRequestInfos;
        prepareSeries(infos.data);
        if(isGraph($("#flotLatenciesVsRequest"))){
            infos.createGraph();
        }else{
            var choiceContainer = $("#choicesLatencyVsRequest");
            createLegend(choiceContainer, infos);
            infos.createGraph();
            setGraphZoomable("#flotLatenciesVsRequest", "#overviewLatenciesVsRequest");
            $('#footerLatenciesVsRequest .legendColorBox > div').each(function(i){
                $(this).clone().prependTo(choiceContainer.find("li").eq(i));
            });
        }
};

var hitsPerSecondInfos = {
        data: {"result": {"minY": 3.3333333333333335, "minX": 1.7968257E12, "maxY": 3.3333333333333335, "series": [{"data": [[1.7968257E12, 3.3333333333333335]], "isOverall": false, "label": "hitsPerSecond", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.7968257E12, "title": "Hits Per Second"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of hits / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendHitsPerSecond"
                },
                selection: {
                    mode : 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y.2 hits/sec"
                }
            };
        },
        createGraph: function createGraph() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesHitsPerSecond"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotHitsPerSecond"), dataset, options);
            // setup overview
            $.plot($("#overviewHitsPerSecond"), dataset, prepareOverviewOptions(options));
        }
};

// Hits per second
function refreshHitsPerSecond(fixTimestamps) {
    var infos = hitsPerSecondInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 25200000);
    }
    if (isGraph($("#flotHitsPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesHitsPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotHitsPerSecond", "#overviewHitsPerSecond");
        $('#footerHitsPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var codesPerSecondInfos = {
        data: {"result": {"minY": 3.3333333333333335, "minX": 1.7968257E12, "maxY": 3.3333333333333335, "series": [{"data": [[1.7968257E12, 3.3333333333333335]], "isOverall": false, "label": "200", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.7968257E12, "title": "Codes Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of responses / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendCodesPerSecond"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "Number of Response Codes %s at %x was %y.2 responses / sec"
                }
            };
        },
    createGraph: function() {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesCodesPerSecond"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotCodesPerSecond"), dataset, options);
        // setup overview
        $.plot($("#overviewCodesPerSecond"), dataset, prepareOverviewOptions(options));
    }
};

// Codes per second
function refreshCodesPerSecond(fixTimestamps) {
    var infos = codesPerSecondInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 25200000);
    }
    if(isGraph($("#flotCodesPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesCodesPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotCodesPerSecond", "#overviewCodesPerSecond");
        $('#footerCodesPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var transactionsPerSecondInfos = {
        data: {"result": {"minY": 3.3333333333333335, "minX": 1.7968257E12, "maxY": 3.3333333333333335, "series": [{"data": [[1.7968257E12, 3.3333333333333335]], "isOverall": false, "label": "GET /availabilities-success", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.7968257E12, "title": "Transactions Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of transactions / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendTransactionsPerSecond"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y transactions / sec"
                }
            };
        },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesTransactionsPerSecond"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotTransactionsPerSecond"), dataset, options);
        // setup overview
        $.plot($("#overviewTransactionsPerSecond"), dataset, prepareOverviewOptions(options));
    }
};

// Transactions per second
function refreshTransactionsPerSecond(fixTimestamps) {
    var infos = transactionsPerSecondInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyTransactionsPerSecond");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 25200000);
    }
    if(isGraph($("#flotTransactionsPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTransactionsPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTransactionsPerSecond", "#overviewTransactionsPerSecond");
        $('#footerTransactionsPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var totalTPSInfos = {
        data: {"result": {"minY": 3.3333333333333335, "minX": 1.7968257E12, "maxY": 3.3333333333333335, "series": [{"data": [[1.7968257E12, 3.3333333333333335]], "isOverall": false, "label": "Transaction-success", "isController": false}, {"data": [], "isOverall": false, "label": "Transaction-failure", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.7968257E12, "title": "Total Transactions Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of transactions / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendTotalTPS"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y transactions / sec"
                },
                colors: ["#9ACD32", "#FF6347"]
            };
        },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesTotalTPS"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotTotalTPS"), dataset, options);
        // setup overview
        $.plot($("#overviewTotalTPS"), dataset, prepareOverviewOptions(options));
    }
};

// Total Transactions per second
function refreshTotalTPS(fixTimestamps) {
    var infos = totalTPSInfos;
    // We want to ignore seriesFilter
    prepareSeries(infos.data, false, true);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 25200000);
    }
    if(isGraph($("#flotTotalTPS"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTotalTPS");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTotalTPS", "#overviewTotalTPS");
        $('#footerTotalTPS .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

// Collapse the graph matching the specified DOM element depending the collapsed
// status
function collapse(elem, collapsed){
    if(collapsed){
        $(elem).parent().find(".fa-chevron-up").removeClass("fa-chevron-up").addClass("fa-chevron-down");
    } else {
        $(elem).parent().find(".fa-chevron-down").removeClass("fa-chevron-down").addClass("fa-chevron-up");
        if (elem.id == "bodyBytesThroughputOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshBytesThroughputOverTime(true);
            }
            document.location.href="#bytesThroughputOverTime";
        } else if (elem.id == "bodyLatenciesOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshLatenciesOverTime(true);
            }
            document.location.href="#latenciesOverTime";
        } else if (elem.id == "bodyCustomGraph") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshCustomGraph(true);
            }
            document.location.href="#responseCustomGraph";
        } else if (elem.id == "bodyConnectTimeOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshConnectTimeOverTime(true);
            }
            document.location.href="#connectTimeOverTime";
        } else if (elem.id == "bodyResponseTimePercentilesOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimePercentilesOverTime(true);
            }
            document.location.href="#responseTimePercentilesOverTime";
        } else if (elem.id == "bodyResponseTimeDistribution") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimeDistribution();
            }
            document.location.href="#responseTimeDistribution" ;
        } else if (elem.id == "bodySyntheticResponseTimeDistribution") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshSyntheticResponseTimeDistribution();
            }
            document.location.href="#syntheticResponseTimeDistribution" ;
        } else if (elem.id == "bodyActiveThreadsOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshActiveThreadsOverTime(true);
            }
            document.location.href="#activeThreadsOverTime";
        } else if (elem.id == "bodyTimeVsThreads") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTimeVsThreads();
            }
            document.location.href="#timeVsThreads" ;
        } else if (elem.id == "bodyCodesPerSecond") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshCodesPerSecond(true);
            }
            document.location.href="#codesPerSecond";
        } else if (elem.id == "bodyTransactionsPerSecond") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTransactionsPerSecond(true);
            }
            document.location.href="#transactionsPerSecond";
        } else if (elem.id == "bodyTotalTPS") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTotalTPS(true);
            }
            document.location.href="#totalTPS";
        } else if (elem.id == "bodyResponseTimeVsRequest") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimeVsRequest();
            }
            document.location.href="#responseTimeVsRequest";
        } else if (elem.id == "bodyLatenciesVsRequest") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshLatenciesVsRequest();
            }
            document.location.href="#latencyVsRequest";
        }
    }
}

/*
 * Activates or deactivates all series of the specified graph (represented by id parameter)
 * depending on checked argument.
 */
function toggleAll(id, checked){
    var placeholder = document.getElementById(id);

    var cases = $(placeholder).find(':checkbox');
    cases.prop('checked', checked);
    $(cases).parent().children().children().toggleClass("legend-disabled", !checked);

    var choiceContainer;
    if ( id == "choicesBytesThroughputOverTime"){
        choiceContainer = $("#choicesBytesThroughputOverTime");
        refreshBytesThroughputOverTime(false);
    } else if(id == "choicesResponseTimesOverTime"){
        choiceContainer = $("#choicesResponseTimesOverTime");
        refreshResponseTimeOverTime(false);
    }else if(id == "choicesResponseCustomGraph"){
        choiceContainer = $("#choicesResponseCustomGraph");
        refreshCustomGraph(false);
    } else if ( id == "choicesLatenciesOverTime"){
        choiceContainer = $("#choicesLatenciesOverTime");
        refreshLatenciesOverTime(false);
    } else if ( id == "choicesConnectTimeOverTime"){
        choiceContainer = $("#choicesConnectTimeOverTime");
        refreshConnectTimeOverTime(false);
    } else if ( id == "choicesResponseTimePercentilesOverTime"){
        choiceContainer = $("#choicesResponseTimePercentilesOverTime");
        refreshResponseTimePercentilesOverTime(false);
    } else if ( id == "choicesResponseTimePercentiles"){
        choiceContainer = $("#choicesResponseTimePercentiles");
        refreshResponseTimePercentiles();
    } else if(id == "choicesActiveThreadsOverTime"){
        choiceContainer = $("#choicesActiveThreadsOverTime");
        refreshActiveThreadsOverTime(false);
    } else if ( id == "choicesTimeVsThreads"){
        choiceContainer = $("#choicesTimeVsThreads");
        refreshTimeVsThreads();
    } else if ( id == "choicesSyntheticResponseTimeDistribution"){
        choiceContainer = $("#choicesSyntheticResponseTimeDistribution");
        refreshSyntheticResponseTimeDistribution();
    } else if ( id == "choicesResponseTimeDistribution"){
        choiceContainer = $("#choicesResponseTimeDistribution");
        refreshResponseTimeDistribution();
    } else if ( id == "choicesHitsPerSecond"){
        choiceContainer = $("#choicesHitsPerSecond");
        refreshHitsPerSecond(false);
    } else if(id == "choicesCodesPerSecond"){
        choiceContainer = $("#choicesCodesPerSecond");
        refreshCodesPerSecond(false);
    } else if ( id == "choicesTransactionsPerSecond"){
        choiceContainer = $("#choicesTransactionsPerSecond");
        refreshTransactionsPerSecond(false);
    } else if ( id == "choicesTotalTPS"){
        choiceContainer = $("#choicesTotalTPS");
        refreshTotalTPS(false);
    } else if ( id == "choicesResponseTimeVsRequest"){
        choiceContainer = $("#choicesResponseTimeVsRequest");
        refreshResponseTimeVsRequest();
    } else if ( id == "choicesLatencyVsRequest"){
        choiceContainer = $("#choicesLatencyVsRequest");
        refreshLatenciesVsRequest();
    }
    var color = checked ? "black" : "#818181";
    if(choiceContainer != null) {
        choiceContainer.find("label").each(function(){
            this.style.color = color;
        });
    }
}

