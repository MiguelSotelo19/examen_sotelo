const TestController = {};
const ENV = import.meta.env;

const API_URL = `http://${ENV.VITE_API_HOST}:${ENV.VITE_API_PORT}${ENV.VITE_API_BASE}`;

TestController.callAPI = async (a, b) => {
    await fetch(`${API_URL}`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            a: a,
            b: b
        })
    })
    .then(response => response.json())
    .then(result => {
        console.log(result);
        alert(result);
    })
    .catch((error) => {
        console.error('ERROR al llamar la API: ', error);
    });
};

export default TestController;