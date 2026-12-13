import http from 'k6/http';
import { check, sleep } from 'k6';
import encoding from 'k6/encoding';

const auth = 'Basic ' + encoding.b64encode('user1:password');

export const options = {
    vus: 100,
    duration: '1m',

    summaryTrendStats: [
        'avg',
        'min',
        'med',
        'max',
        'p(90)',
        'p(95)',
        'p(99)'
    ],

    thresholds: {
        http_req_duration: ['p(95)<300'],
        http_req_failed: ['rate<0.01'],
    },
};

export default function () {
    const res = http.get('http://host.docker.internal:8080/orders?page=0&size=10', {
        headers: {
            Authorization: auth,
            Accept: 'application/json',
        },
    });

    check(res, {
        'status 200': (r) => r.status === 200,
    });

    sleep(1);
}