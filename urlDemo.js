import url from 'url'

const urlString = 'https://example.com:8080/path/name?query=string#hash'

const urlObject = new URL(urlString);

const params = new URLSearchParams(urlObject.search);
params.append("limit", "5");