import { useState, useCallback } from "react";

const useHttp = () => {
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    //функция по получению данных с сервера
    const request = useCallback(async (url, method = 'GET', body = null, headers = {'Content-Type': 'application/json'}) => {
        setLoading(true);

        try {
            let requestPost = body;
            if (body && typeof body === 'object' && method !== 'GET') {
                requestPost = JSON.stringify(body);
            }

            const response = await fetch(url, {method, body: requestPost, headers});

            if (!response.ok) {
                throw new Error(`Could not fetch ${url}, status: ${response.status}`);
            }
            const data = await response.json();

            setLoading(false);
            return data;
        } catch(e) {
            setLoading(false);
            setError(e.message);
            throw e;
        }
    }, []);

    //функция по отправке данных на сервер
    const post = useCallback(async (url, body, headers = {'Content-Type': 'application/json'}) => {
        return await request(url, 'POST', body, headers);
    }, [request]);

    return {loading, error, request, post}
}

export default useHttp;