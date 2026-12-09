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
        data: {"result": {"minY": 10.0, "minX": 0.0, "maxY": 923.0, "series": [{"data": [[0.0, 10.0], [0.1, 10.0], [0.2, 10.0], [0.3, 10.0], [0.4, 10.0], [0.5, 317.0], [0.6, 317.0], [0.7, 317.0], [0.8, 317.0], [0.9, 317.0], [1.0, 318.0], [1.1, 318.0], [1.2, 318.0], [1.3, 318.0], [1.4, 318.0], [1.5, 319.0], [1.6, 319.0], [1.7, 319.0], [1.8, 319.0], [1.9, 319.0], [2.0, 326.0], [2.1, 326.0], [2.2, 326.0], [2.3, 326.0], [2.4, 326.0], [2.5, 330.0], [2.6, 330.0], [2.7, 330.0], [2.8, 330.0], [2.9, 330.0], [3.0, 330.0], [3.1, 330.0], [3.2, 330.0], [3.3, 330.0], [3.4, 330.0], [3.5, 330.0], [3.6, 330.0], [3.7, 330.0], [3.8, 330.0], [3.9, 330.0], [4.0, 331.0], [4.1, 331.0], [4.2, 331.0], [4.3, 331.0], [4.4, 331.0], [4.5, 332.0], [4.6, 332.0], [4.7, 332.0], [4.8, 332.0], [4.9, 332.0], [5.0, 333.0], [5.1, 333.0], [5.2, 333.0], [5.3, 333.0], [5.4, 333.0], [5.5, 334.0], [5.6, 334.0], [5.7, 334.0], [5.8, 334.0], [5.9, 334.0], [6.0, 334.0], [6.1, 334.0], [6.2, 334.0], [6.3, 334.0], [6.4, 334.0], [6.5, 335.0], [6.6, 335.0], [6.7, 335.0], [6.8, 335.0], [6.9, 335.0], [7.0, 335.0], [7.1, 335.0], [7.2, 335.0], [7.3, 335.0], [7.4, 335.0], [7.5, 335.0], [7.6, 335.0], [7.7, 335.0], [7.8, 335.0], [7.9, 335.0], [8.0, 335.0], [8.1, 335.0], [8.2, 335.0], [8.3, 335.0], [8.4, 335.0], [8.5, 336.0], [8.6, 336.0], [8.7, 336.0], [8.8, 336.0], [8.9, 336.0], [9.0, 336.0], [9.1, 336.0], [9.2, 336.0], [9.3, 336.0], [9.4, 336.0], [9.5, 337.0], [9.6, 337.0], [9.7, 337.0], [9.8, 337.0], [9.9, 337.0], [10.0, 337.0], [10.1, 337.0], [10.2, 337.0], [10.3, 337.0], [10.4, 337.0], [10.5, 338.0], [10.6, 338.0], [10.7, 338.0], [10.8, 338.0], [10.9, 338.0], [11.0, 338.0], [11.1, 338.0], [11.2, 338.0], [11.3, 338.0], [11.4, 338.0], [11.5, 339.0], [11.6, 339.0], [11.7, 339.0], [11.8, 339.0], [11.9, 339.0], [12.0, 339.0], [12.1, 339.0], [12.2, 339.0], [12.3, 339.0], [12.4, 339.0], [12.5, 339.0], [12.6, 339.0], [12.7, 339.0], [12.8, 339.0], [12.9, 339.0], [13.0, 340.0], [13.1, 340.0], [13.2, 340.0], [13.3, 340.0], [13.4, 340.0], [13.5, 340.0], [13.6, 340.0], [13.7, 340.0], [13.8, 340.0], [13.9, 340.0], [14.0, 340.0], [14.1, 340.0], [14.2, 340.0], [14.3, 340.0], [14.4, 340.0], [14.5, 340.0], [14.6, 340.0], [14.7, 340.0], [14.8, 340.0], [14.9, 340.0], [15.0, 341.0], [15.1, 341.0], [15.2, 341.0], [15.3, 341.0], [15.4, 341.0], [15.5, 342.0], [15.6, 342.0], [15.7, 342.0], [15.8, 342.0], [15.9, 342.0], [16.0, 345.0], [16.1, 345.0], [16.2, 345.0], [16.3, 345.0], [16.4, 345.0], [16.5, 345.0], [16.6, 345.0], [16.7, 345.0], [16.8, 345.0], [16.9, 345.0], [17.0, 346.0], [17.1, 346.0], [17.2, 346.0], [17.3, 346.0], [17.4, 346.0], [17.5, 346.0], [17.6, 346.0], [17.7, 346.0], [17.8, 346.0], [17.9, 346.0], [18.0, 346.0], [18.1, 346.0], [18.2, 346.0], [18.3, 346.0], [18.4, 346.0], [18.5, 346.0], [18.6, 346.0], [18.7, 346.0], [18.8, 346.0], [18.9, 346.0], [19.0, 346.0], [19.1, 346.0], [19.2, 346.0], [19.3, 346.0], [19.4, 346.0], [19.5, 348.0], [19.6, 348.0], [19.7, 348.0], [19.8, 348.0], [19.9, 348.0], [20.0, 348.0], [20.1, 348.0], [20.2, 348.0], [20.3, 348.0], [20.4, 348.0], [20.5, 350.0], [20.6, 350.0], [20.7, 350.0], [20.8, 350.0], [20.9, 350.0], [21.0, 351.0], [21.1, 351.0], [21.2, 351.0], [21.3, 351.0], [21.4, 351.0], [21.5, 352.0], [21.6, 352.0], [21.7, 352.0], [21.8, 352.0], [21.9, 352.0], [22.0, 352.0], [22.1, 352.0], [22.2, 352.0], [22.3, 352.0], [22.4, 352.0], [22.5, 352.0], [22.6, 352.0], [22.7, 352.0], [22.8, 352.0], [22.9, 352.0], [23.0, 353.0], [23.1, 353.0], [23.2, 353.0], [23.3, 353.0], [23.4, 353.0], [23.5, 353.0], [23.6, 353.0], [23.7, 353.0], [23.8, 353.0], [23.9, 353.0], [24.0, 355.0], [24.1, 355.0], [24.2, 355.0], [24.3, 355.0], [24.4, 355.0], [24.5, 355.0], [24.6, 355.0], [24.7, 355.0], [24.8, 355.0], [24.9, 355.0], [25.0, 356.0], [25.1, 356.0], [25.2, 356.0], [25.3, 356.0], [25.4, 356.0], [25.5, 357.0], [25.6, 357.0], [25.7, 357.0], [25.8, 357.0], [25.9, 357.0], [26.0, 358.0], [26.1, 358.0], [26.2, 358.0], [26.3, 358.0], [26.4, 358.0], [26.5, 359.0], [26.6, 359.0], [26.7, 359.0], [26.8, 359.0], [26.9, 359.0], [27.0, 360.0], [27.1, 360.0], [27.2, 360.0], [27.3, 360.0], [27.4, 360.0], [27.5, 360.0], [27.6, 360.0], [27.7, 360.0], [27.8, 360.0], [27.9, 360.0], [28.0, 360.0], [28.1, 360.0], [28.2, 360.0], [28.3, 360.0], [28.4, 360.0], [28.5, 361.0], [28.6, 361.0], [28.7, 361.0], [28.8, 361.0], [28.9, 361.0], [29.0, 362.0], [29.1, 362.0], [29.2, 362.0], [29.3, 362.0], [29.4, 362.0], [29.5, 362.0], [29.6, 362.0], [29.7, 362.0], [29.8, 362.0], [29.9, 362.0], [30.0, 363.0], [30.1, 363.0], [30.2, 363.0], [30.3, 363.0], [30.4, 363.0], [30.5, 363.0], [30.6, 363.0], [30.7, 363.0], [30.8, 363.0], [30.9, 363.0], [31.0, 367.0], [31.1, 367.0], [31.2, 367.0], [31.3, 367.0], [31.4, 367.0], [31.5, 367.0], [31.6, 367.0], [31.7, 367.0], [31.8, 367.0], [31.9, 367.0], [32.0, 368.0], [32.1, 368.0], [32.2, 368.0], [32.3, 368.0], [32.4, 368.0], [32.5, 368.0], [32.6, 368.0], [32.7, 368.0], [32.8, 368.0], [32.9, 368.0], [33.0, 368.0], [33.1, 368.0], [33.2, 368.0], [33.3, 368.0], [33.4, 368.0], [33.5, 369.0], [33.6, 369.0], [33.7, 369.0], [33.8, 369.0], [33.9, 369.0], [34.0, 369.0], [34.1, 369.0], [34.2, 369.0], [34.3, 369.0], [34.4, 369.0], [34.5, 371.0], [34.6, 371.0], [34.7, 371.0], [34.8, 371.0], [34.9, 371.0], [35.0, 372.0], [35.1, 372.0], [35.2, 372.0], [35.3, 372.0], [35.4, 372.0], [35.5, 373.0], [35.6, 373.0], [35.7, 373.0], [35.8, 373.0], [35.9, 373.0], [36.0, 373.0], [36.1, 373.0], [36.2, 373.0], [36.3, 373.0], [36.4, 373.0], [36.5, 373.0], [36.6, 373.0], [36.7, 373.0], [36.8, 373.0], [36.9, 373.0], [37.0, 374.0], [37.1, 374.0], [37.2, 374.0], [37.3, 374.0], [37.4, 374.0], [37.5, 375.0], [37.6, 375.0], [37.7, 375.0], [37.8, 375.0], [37.9, 375.0], [38.0, 375.0], [38.1, 375.0], [38.2, 375.0], [38.3, 375.0], [38.4, 375.0], [38.5, 376.0], [38.6, 376.0], [38.7, 376.0], [38.8, 376.0], [38.9, 376.0], [39.0, 377.0], [39.1, 377.0], [39.2, 377.0], [39.3, 377.0], [39.4, 377.0], [39.5, 377.0], [39.6, 377.0], [39.7, 377.0], [39.8, 377.0], [39.9, 377.0], [40.0, 378.0], [40.1, 378.0], [40.2, 378.0], [40.3, 378.0], [40.4, 378.0], [40.5, 379.0], [40.6, 379.0], [40.7, 379.0], [40.8, 379.0], [40.9, 379.0], [41.0, 379.0], [41.1, 379.0], [41.2, 379.0], [41.3, 379.0], [41.4, 379.0], [41.5, 379.0], [41.6, 379.0], [41.7, 379.0], [41.8, 379.0], [41.9, 379.0], [42.0, 380.0], [42.1, 380.0], [42.2, 380.0], [42.3, 380.0], [42.4, 380.0], [42.5, 380.0], [42.6, 380.0], [42.7, 380.0], [42.8, 380.0], [42.9, 380.0], [43.0, 380.0], [43.1, 380.0], [43.2, 380.0], [43.3, 380.0], [43.4, 380.0], [43.5, 381.0], [43.6, 381.0], [43.7, 381.0], [43.8, 381.0], [43.9, 381.0], [44.0, 381.0], [44.1, 381.0], [44.2, 381.0], [44.3, 381.0], [44.4, 381.0], [44.5, 381.0], [44.6, 381.0], [44.7, 381.0], [44.8, 381.0], [44.9, 381.0], [45.0, 383.0], [45.1, 383.0], [45.2, 383.0], [45.3, 383.0], [45.4, 383.0], [45.5, 384.0], [45.6, 384.0], [45.7, 384.0], [45.8, 384.0], [45.9, 384.0], [46.0, 384.0], [46.1, 384.0], [46.2, 384.0], [46.3, 384.0], [46.4, 384.0], [46.5, 384.0], [46.6, 384.0], [46.7, 384.0], [46.8, 384.0], [46.9, 384.0], [47.0, 385.0], [47.1, 385.0], [47.2, 385.0], [47.3, 385.0], [47.4, 385.0], [47.5, 385.0], [47.6, 385.0], [47.7, 385.0], [47.8, 385.0], [47.9, 385.0], [48.0, 386.0], [48.1, 386.0], [48.2, 386.0], [48.3, 386.0], [48.4, 386.0], [48.5, 387.0], [48.6, 387.0], [48.7, 387.0], [48.8, 387.0], [48.9, 387.0], [49.0, 388.0], [49.1, 388.0], [49.2, 388.0], [49.3, 388.0], [49.4, 388.0], [49.5, 389.0], [49.6, 389.0], [49.7, 389.0], [49.8, 389.0], [49.9, 389.0], [50.0, 390.0], [50.1, 390.0], [50.2, 390.0], [50.3, 390.0], [50.4, 390.0], [50.5, 390.0], [50.6, 390.0], [50.7, 390.0], [50.8, 390.0], [50.9, 390.0], [51.0, 391.0], [51.1, 391.0], [51.2, 391.0], [51.3, 391.0], [51.4, 391.0], [51.5, 392.0], [51.6, 392.0], [51.7, 392.0], [51.8, 392.0], [51.9, 392.0], [52.0, 394.0], [52.1, 394.0], [52.2, 394.0], [52.3, 394.0], [52.4, 394.0], [52.5, 394.0], [52.6, 394.0], [52.7, 394.0], [52.8, 394.0], [52.9, 394.0], [53.0, 397.0], [53.1, 397.0], [53.2, 397.0], [53.3, 397.0], [53.4, 397.0], [53.5, 398.0], [53.6, 398.0], [53.7, 398.0], [53.8, 398.0], [53.9, 398.0], [54.0, 399.0], [54.1, 399.0], [54.2, 399.0], [54.3, 399.0], [54.4, 399.0], [54.5, 399.0], [54.6, 399.0], [54.7, 399.0], [54.8, 399.0], [54.9, 399.0], [55.0, 400.0], [55.1, 400.0], [55.2, 400.0], [55.3, 400.0], [55.4, 400.0], [55.5, 400.0], [55.6, 400.0], [55.7, 400.0], [55.8, 400.0], [55.9, 400.0], [56.0, 401.0], [56.1, 401.0], [56.2, 401.0], [56.3, 401.0], [56.4, 401.0], [56.5, 402.0], [56.6, 402.0], [56.7, 402.0], [56.8, 402.0], [56.9, 402.0], [57.0, 403.0], [57.1, 403.0], [57.2, 403.0], [57.3, 403.0], [57.4, 403.0], [57.5, 403.0], [57.6, 403.0], [57.7, 403.0], [57.8, 403.0], [57.9, 403.0], [58.0, 404.0], [58.1, 404.0], [58.2, 404.0], [58.3, 404.0], [58.4, 404.0], [58.5, 405.0], [58.6, 405.0], [58.7, 405.0], [58.8, 405.0], [58.9, 405.0], [59.0, 405.0], [59.1, 405.0], [59.2, 405.0], [59.3, 405.0], [59.4, 405.0], [59.5, 406.0], [59.6, 406.0], [59.7, 406.0], [59.8, 406.0], [59.9, 406.0], [60.0, 407.0], [60.1, 407.0], [60.2, 407.0], [60.3, 407.0], [60.4, 407.0], [60.5, 408.0], [60.6, 408.0], [60.7, 408.0], [60.8, 408.0], [60.9, 408.0], [61.0, 409.0], [61.1, 409.0], [61.2, 409.0], [61.3, 409.0], [61.4, 409.0], [61.5, 412.0], [61.6, 412.0], [61.7, 412.0], [61.8, 412.0], [61.9, 412.0], [62.0, 414.0], [62.1, 414.0], [62.2, 414.0], [62.3, 414.0], [62.4, 414.0], [62.5, 419.0], [62.6, 419.0], [62.7, 419.0], [62.8, 419.0], [62.9, 419.0], [63.0, 419.0], [63.1, 419.0], [63.2, 419.0], [63.3, 419.0], [63.4, 419.0], [63.5, 419.0], [63.6, 419.0], [63.7, 419.0], [63.8, 419.0], [63.9, 419.0], [64.0, 420.0], [64.1, 420.0], [64.2, 420.0], [64.3, 420.0], [64.4, 420.0], [64.5, 422.0], [64.6, 422.0], [64.7, 422.0], [64.8, 422.0], [64.9, 422.0], [65.0, 423.0], [65.1, 423.0], [65.2, 423.0], [65.3, 423.0], [65.4, 423.0], [65.5, 425.0], [65.6, 425.0], [65.7, 425.0], [65.8, 425.0], [65.9, 425.0], [66.0, 425.0], [66.1, 425.0], [66.2, 425.0], [66.3, 425.0], [66.4, 425.0], [66.5, 425.0], [66.6, 425.0], [66.7, 425.0], [66.8, 425.0], [66.9, 425.0], [67.0, 428.0], [67.1, 428.0], [67.2, 428.0], [67.3, 428.0], [67.4, 428.0], [67.5, 433.0], [67.6, 433.0], [67.7, 433.0], [67.8, 433.0], [67.9, 433.0], [68.0, 433.0], [68.1, 433.0], [68.2, 433.0], [68.3, 433.0], [68.4, 433.0], [68.5, 436.0], [68.6, 436.0], [68.7, 436.0], [68.8, 436.0], [68.9, 436.0], [69.0, 439.0], [69.1, 439.0], [69.2, 439.0], [69.3, 439.0], [69.4, 439.0], [69.5, 445.0], [69.6, 445.0], [69.7, 445.0], [69.8, 445.0], [69.9, 445.0], [70.0, 446.0], [70.1, 446.0], [70.2, 446.0], [70.3, 446.0], [70.4, 446.0], [70.5, 447.0], [70.6, 447.0], [70.7, 447.0], [70.8, 447.0], [70.9, 447.0], [71.0, 448.0], [71.1, 448.0], [71.2, 448.0], [71.3, 448.0], [71.4, 448.0], [71.5, 448.0], [71.6, 448.0], [71.7, 448.0], [71.8, 448.0], [71.9, 448.0], [72.0, 449.0], [72.1, 449.0], [72.2, 449.0], [72.3, 449.0], [72.4, 449.0], [72.5, 451.0], [72.6, 451.0], [72.7, 451.0], [72.8, 451.0], [72.9, 451.0], [73.0, 452.0], [73.1, 452.0], [73.2, 452.0], [73.3, 452.0], [73.4, 452.0], [73.5, 452.0], [73.6, 452.0], [73.7, 452.0], [73.8, 452.0], [73.9, 452.0], [74.0, 454.0], [74.1, 454.0], [74.2, 454.0], [74.3, 454.0], [74.4, 454.0], [74.5, 455.0], [74.6, 455.0], [74.7, 455.0], [74.8, 455.0], [74.9, 455.0], [75.0, 456.0], [75.1, 456.0], [75.2, 456.0], [75.3, 456.0], [75.4, 456.0], [75.5, 459.0], [75.6, 459.0], [75.7, 459.0], [75.8, 459.0], [75.9, 459.0], [76.0, 460.0], [76.1, 460.0], [76.2, 460.0], [76.3, 460.0], [76.4, 460.0], [76.5, 461.0], [76.6, 461.0], [76.7, 461.0], [76.8, 461.0], [76.9, 461.0], [77.0, 463.0], [77.1, 463.0], [77.2, 463.0], [77.3, 463.0], [77.4, 463.0], [77.5, 464.0], [77.6, 464.0], [77.7, 464.0], [77.8, 464.0], [77.9, 464.0], [78.0, 466.0], [78.1, 466.0], [78.2, 466.0], [78.3, 466.0], [78.4, 466.0], [78.5, 472.0], [78.6, 472.0], [78.7, 472.0], [78.8, 472.0], [78.9, 472.0], [79.0, 475.0], [79.1, 475.0], [79.2, 475.0], [79.3, 475.0], [79.4, 475.0], [79.5, 476.0], [79.6, 476.0], [79.7, 476.0], [79.8, 476.0], [79.9, 476.0], [80.0, 480.0], [80.1, 480.0], [80.2, 480.0], [80.3, 480.0], [80.4, 480.0], [80.5, 480.0], [80.6, 480.0], [80.7, 480.0], [80.8, 480.0], [80.9, 480.0], [81.0, 480.0], [81.1, 480.0], [81.2, 480.0], [81.3, 480.0], [81.4, 480.0], [81.5, 480.0], [81.6, 480.0], [81.7, 480.0], [81.8, 480.0], [81.9, 480.0], [82.0, 481.0], [82.1, 481.0], [82.2, 481.0], [82.3, 481.0], [82.4, 481.0], [82.5, 488.0], [82.6, 488.0], [82.7, 488.0], [82.8, 488.0], [82.9, 488.0], [83.0, 490.0], [83.1, 490.0], [83.2, 490.0], [83.3, 490.0], [83.4, 490.0], [83.5, 491.0], [83.6, 491.0], [83.7, 491.0], [83.8, 491.0], [83.9, 491.0], [84.0, 493.0], [84.1, 493.0], [84.2, 493.0], [84.3, 493.0], [84.4, 493.0], [84.5, 498.0], [84.6, 498.0], [84.7, 498.0], [84.8, 498.0], [84.9, 498.0], [85.0, 503.0], [85.1, 503.0], [85.2, 503.0], [85.3, 503.0], [85.4, 503.0], [85.5, 504.0], [85.6, 504.0], [85.7, 504.0], [85.8, 504.0], [85.9, 504.0], [86.0, 507.0], [86.1, 507.0], [86.2, 507.0], [86.3, 507.0], [86.4, 507.0], [86.5, 510.0], [86.6, 510.0], [86.7, 510.0], [86.8, 510.0], [86.9, 510.0], [87.0, 519.0], [87.1, 519.0], [87.2, 519.0], [87.3, 519.0], [87.4, 519.0], [87.5, 525.0], [87.6, 525.0], [87.7, 525.0], [87.8, 525.0], [87.9, 525.0], [88.0, 526.0], [88.1, 526.0], [88.2, 526.0], [88.3, 526.0], [88.4, 526.0], [88.5, 528.0], [88.6, 528.0], [88.7, 528.0], [88.8, 528.0], [88.9, 528.0], [89.0, 528.0], [89.1, 528.0], [89.2, 528.0], [89.3, 528.0], [89.4, 528.0], [89.5, 540.0], [89.6, 540.0], [89.7, 540.0], [89.8, 540.0], [89.9, 540.0], [90.0, 544.0], [90.1, 544.0], [90.2, 544.0], [90.3, 544.0], [90.4, 544.0], [90.5, 545.0], [90.6, 545.0], [90.7, 545.0], [90.8, 545.0], [90.9, 545.0], [91.0, 547.0], [91.1, 547.0], [91.2, 547.0], [91.3, 547.0], [91.4, 547.0], [91.5, 550.0], [91.6, 550.0], [91.7, 550.0], [91.8, 550.0], [91.9, 550.0], [92.0, 571.0], [92.1, 571.0], [92.2, 571.0], [92.3, 571.0], [92.4, 571.0], [92.5, 572.0], [92.6, 572.0], [92.7, 572.0], [92.8, 572.0], [92.9, 572.0], [93.0, 572.0], [93.1, 572.0], [93.2, 572.0], [93.3, 572.0], [93.4, 572.0], [93.5, 573.0], [93.6, 573.0], [93.7, 573.0], [93.8, 573.0], [93.9, 573.0], [94.0, 580.0], [94.1, 580.0], [94.2, 580.0], [94.3, 580.0], [94.4, 580.0], [94.5, 595.0], [94.6, 595.0], [94.7, 595.0], [94.8, 595.0], [94.9, 595.0], [95.0, 605.0], [95.1, 605.0], [95.2, 605.0], [95.3, 605.0], [95.4, 605.0], [95.5, 637.0], [95.6, 637.0], [95.7, 637.0], [95.8, 637.0], [95.9, 637.0], [96.0, 638.0], [96.1, 638.0], [96.2, 638.0], [96.3, 638.0], [96.4, 638.0], [96.5, 639.0], [96.6, 639.0], [96.7, 639.0], [96.8, 639.0], [96.9, 639.0], [97.0, 653.0], [97.1, 653.0], [97.2, 653.0], [97.3, 653.0], [97.4, 653.0], [97.5, 689.0], [97.6, 689.0], [97.7, 689.0], [97.8, 689.0], [97.9, 689.0], [98.0, 708.0], [98.1, 708.0], [98.2, 708.0], [98.3, 708.0], [98.4, 708.0], [98.5, 743.0], [98.6, 743.0], [98.7, 743.0], [98.8, 743.0], [98.9, 743.0], [99.0, 777.0], [99.1, 777.0], [99.2, 777.0], [99.3, 777.0], [99.4, 777.0], [99.5, 923.0], [99.6, 923.0], [99.7, 923.0], [99.8, 923.0], [99.9, 923.0]], "isOverall": false, "label": "GET /availabilities", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 100.0, "title": "Response Time Percentiles"}},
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
        data: {"result": {"minY": 1.0, "minX": 0.0, "maxY": 109.0, "series": [{"data": [[0.0, 1.0], [300.0, 109.0], [600.0, 6.0], [700.0, 3.0], [400.0, 60.0], [900.0, 1.0], [500.0, 20.0]], "isOverall": false, "label": "GET /availabilities", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 100, "maxX": 900.0, "title": "Response Time Distribution"}},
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
        data: {"result": {"minY": 1.0, "minX": 0.0, "ticks": [[0, "Requests having \nresponse time <= 500ms"], [1, "Requests having \nresponse time > 500ms and <= 1,500ms"], [2, "Requests having \nresponse time > 1,500ms"], [3, "Requests in error"]], "maxY": 169.0, "series": [{"data": [[0.0, 169.0]], "color": "#9ACD32", "isOverall": false, "label": "Requests having \nresponse time <= 500ms", "isController": false}, {"data": [[1.0, 30.0]], "color": "yellow", "isOverall": false, "label": "Requests having \nresponse time > 500ms and <= 1,500ms", "isController": false}, {"data": [], "color": "orange", "isOverall": false, "label": "Requests having \nresponse time > 1,500ms", "isController": false}, {"data": [[3.0, 1.0]], "color": "#FF6347", "isOverall": false, "label": "Requests in error", "isController": false}], "supportsControllersDiscrimination": false, "maxX": 3.0, "title": "Synthetic Response Times Distribution"}},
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
        data: {"result": {"minY": 11.425000000000002, "minX": 1.79682576E12, "maxY": 11.425000000000002, "series": [{"data": [[1.79682576E12, 11.425000000000002]], "isOverall": false, "label": "20 nguoi dung x 10 vong", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79682576E12, "title": "Active Threads Over Time"}},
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
        data: {"result": {"minY": 286.4, "minX": 1.0, "maxY": 529.4074074074074, "series": [{"data": [[8.0, 359.6363636363637], [2.0, 338.0], [9.0, 355.0], [10.0, 367.38461538461536], [11.0, 364.77777777777777], [3.0, 286.4], [12.0, 409.73333333333335], [13.0, 408.875], [14.0, 450.2173913043478], [15.0, 494.4333333333332], [4.0, 322.25], [16.0, 529.4074074074074], [1.0, 352.0], [5.0, 335.0], [6.0, 334.5], [7.0, 348.875]], "isOverall": false, "label": "GET /availabilities", "isController": false}, {"data": [[11.425000000000002, 418.10500000000013]], "isOverall": false, "label": "GET /availabilities-Aggregated", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 16.0, "title": "Time VS Threads"}},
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
        data : {"result": {"minY": 780.0, "minX": 1.79682576E12, "maxY": 4547.733333333334, "series": [{"data": [[1.79682576E12, 4547.733333333334]], "isOverall": false, "label": "Bytes received per second", "isController": false}, {"data": [[1.79682576E12, 780.0]], "isOverall": false, "label": "Bytes sent per second", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79682576E12, "title": "Bytes Throughput Over Time"}},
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
        data: {"result": {"minY": 418.10500000000013, "minX": 1.79682576E12, "maxY": 418.10500000000013, "series": [{"data": [[1.79682576E12, 418.10500000000013]], "isOverall": false, "label": "GET /availabilities", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79682576E12, "title": "Response Time Over Time"}},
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
        data: {"result": {"minY": 418.02, "minX": 1.79682576E12, "maxY": 418.02, "series": [{"data": [[1.79682576E12, 418.02]], "isOverall": false, "label": "GET /availabilities", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79682576E12, "title": "Latencies Over Time"}},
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
        data: {"result": {"minY": 0.4299999999999996, "minX": 1.79682576E12, "maxY": 0.4299999999999996, "series": [{"data": [[1.79682576E12, 0.4299999999999996]], "isOverall": false, "label": "GET /availabilities", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79682576E12, "title": "Connect Time Over Time"}},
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
        data: {"result": {"minY": 317.0, "minX": 1.79682576E12, "maxY": 923.0, "series": [{"data": [[1.79682576E12, 923.0]], "isOverall": false, "label": "Max", "isController": false}, {"data": [[1.79682576E12, 317.0]], "isOverall": false, "label": "Min", "isController": false}, {"data": [[1.79682576E12, 544.0]], "isOverall": false, "label": "90th percentile", "isController": false}, {"data": [[1.79682576E12, 777.0]], "isOverall": false, "label": "99th percentile", "isController": false}, {"data": [[1.79682576E12, 390.0]], "isOverall": false, "label": "Median", "isController": false}, {"data": [[1.79682576E12, 605.0]], "isOverall": false, "label": "95th percentile", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79682576E12, "title": "Response Time Percentiles Over Time (successful requests only)"}},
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
    data: {"result": {"minY": 10.0, "minX": 4.0, "maxY": 513.0, "series": [{"data": [[4.0, 327.5], [16.0, 336.5], [32.0, 484.0], [10.0, 340.0], [24.0, 368.5], [25.0, 358.0], [28.0, 513.0], [30.0, 402.5], [31.0, 401.0]], "isOverall": false, "label": "Successes", "isController": false}, {"data": [[10.0, 10.0]], "isOverall": false, "label": "Failures", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 32.0, "title": "Response Time Vs Request"}},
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
    data: {"result": {"minY": 10.0, "minX": 4.0, "maxY": 513.0, "series": [{"data": [[4.0, 327.5], [16.0, 336.5], [32.0, 484.0], [10.0, 340.0], [24.0, 368.5], [25.0, 358.0], [28.0, 513.0], [30.0, 402.5], [31.0, 401.0]], "isOverall": false, "label": "Successes", "isController": false}, {"data": [[10.0, 10.0]], "isOverall": false, "label": "Failures", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 32.0, "title": "Latencies Vs Request"}},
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
        data: {"result": {"minY": 3.3333333333333335, "minX": 1.79682576E12, "maxY": 3.3333333333333335, "series": [{"data": [[1.79682576E12, 3.3333333333333335]], "isOverall": false, "label": "hitsPerSecond", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79682576E12, "title": "Hits Per Second"}},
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
        data: {"result": {"minY": 0.016666666666666666, "minX": 1.79682576E12, "maxY": 3.316666666666667, "series": [{"data": [[1.79682576E12, 3.316666666666667]], "isOverall": false, "label": "200", "isController": false}, {"data": [[1.79682576E12, 0.016666666666666666]], "isOverall": false, "label": "429", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79682576E12, "title": "Codes Per Second"}},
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
        data: {"result": {"minY": 0.016666666666666666, "minX": 1.79682576E12, "maxY": 3.316666666666667, "series": [{"data": [[1.79682576E12, 0.016666666666666666]], "isOverall": false, "label": "GET /availabilities-failure", "isController": false}, {"data": [[1.79682576E12, 3.316666666666667]], "isOverall": false, "label": "GET /availabilities-success", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79682576E12, "title": "Transactions Per Second"}},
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
        data: {"result": {"minY": 0.016666666666666666, "minX": 1.79682576E12, "maxY": 3.316666666666667, "series": [{"data": [[1.79682576E12, 3.316666666666667]], "isOverall": false, "label": "Transaction-success", "isController": false}, {"data": [[1.79682576E12, 0.016666666666666666]], "isOverall": false, "label": "Transaction-failure", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79682576E12, "title": "Total Transactions Per Second"}},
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

