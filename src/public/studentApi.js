const apiRequest = async (url, method = 'GET', data) => {
   
    const res = await fetch(url, {
        method,
        headers: {
            "Content-Type": "application/json"
        },
        body: data ? JSON.stringify(data) : undefined
    });

    return await res.json();
};

window.apiRequest = apiRequest;