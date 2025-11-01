# CloudTalk Performance Testing

Performance testing suite for API endpoints using k6.

## Prerequisites

- [Node.js](https://nodejs.org/) (v14 or higher)
- [k6](https://k6.io/docs/getting-started/installation/) - Load testing tool

## Installation

Install project dependencies:

```bash
npm install
```

## Running Tests

Execute the performance tests:

```bash
k6 run src/timestamp_converter_perf_test.ts
```

## Test Configuration

The tests are configured with:
- 2 virtual users (VUs)
- 2 seconds duration
- Response time threshold: 
  - 95th percentile < 500ms
  - 99th percentile < 1000ms
  - Maximum response time < 1500ms
- Throughput threshold: > 1 request per second
- Failure rate threshold: < 1%
- Check rate threshold: > 99%


### Current test results
```bash 
 k6 run src/timestamp_converter_perf_test.ts

         /\      Grafana   /‾‾/                                                                                                                                                                                                                                                                                             
    /\  /  \     |\  __   /  /                                                                                                                                                                                                                                                                                              
   /  \/    \    | |/ /  /   ‾‾\                                                                                                                                                                                                                                                                                            
  /          \   |   (  |  (‾)  |                                                                                                                                                                                                                                                                                           
 / __________ \  |_|\_\  \_____/ 

     execution: local
        script: src/timestamp_converter_perf_test.ts
        output: -

     scenarios: (100.00%) 1 scenario, 2 max VUs, 32s max duration (incl. graceful stop):
              * default: 2 looping VUs for 2s (gracefulStop: 30s)



  █ THRESHOLDS 

    checks
    ✓ 'rate>0.99' rate=100.00%

    http_req_duration
    ✓ 'p(95)<500' p(95)=21.87ms
    ✓ 'p(99)<1000' p(99)=21.94ms
    ✓ 'max<1500' max=21.96ms

    http_req_failed
    ✓ 'rate<0.10' rate=0.00%

    http_reqs
    ✓ 'rate>1' rate=1.905412/s


  █ TOTAL RESULTS 

    checks_total.......: 8       3.810825/s
    checks_succeeded...: 100.00% 8 out of 8
    checks_failed......: 0.00%   0 out of 8

    ✓ status is 200
    ✓ body contains expected date

    HTTP
    http_req_duration..............: avg=20.42ms min=17.45ms med=21.13ms max=21.96ms p(90)=21.78ms p(95)=21.87ms
      { expected_response:true }...: avg=20.42ms min=17.45ms med=21.13ms max=21.96ms p(90)=21.78ms p(95)=21.87ms
    http_req_failed................: 0.00%  0 out of 4
    http_reqs......................: 4      1.905412/s

    EXECUTION
    iteration_duration.............: avg=1.04s   min=1.02s   med=1.04s   max=1.07s   p(90)=1.07s   p(95)=1.07s  
    iterations.....................: 4      1.905412/s
    vus............................: 2      min=2      max=2
    vus_max........................: 2      min=2      max=2

    NETWORK
    data_received..................: 8.5 kB 4.0 kB/s
    data_sent......................: 1.2 kB 590 B/s




running (02.1s), 0/2 VUs, 4 complete and 0 interrupted iterations
default ✓ [======================================] 2 VUs  2s
```