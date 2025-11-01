import http from "k6/http";
import { check, sleep } from "k6";
import { Options } from "k6/options";

export const options: Options = {
    vus: 2,
    duration: "2s",
    thresholds: {
        http_req_duration: ["p(95)<500", "p(99)<1000", "max<1500"],
        http_reqs: ["rate>1"],
        http_req_failed: ["rate<0.10"],
        checks: ["rate>0.99"],
    },
};

const BASE_URL = "https://helloacm.com/api/unix-timestamp-converter/?cached&s="
const TIMESTAMP = "1761974752"
const DATE = "2025-11-01 05:25:52"

export default function () {
    const url = `${BASE_URL}${TIMESTAMP}`;
    // console.log(`Requesting ${url}`);

    const res = http.get(url);

    check(res, {
        "status is 200": (r) => r.status === 200,
        "body contains expected date": (r) => r.body?.includes(DATE),
    });
    sleep(1) // to avoid being rate limited
}