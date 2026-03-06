const fs = require('fs');
const https = require('https');
const path = require('path');

const urls = {
    "splash": "https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ8Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpbCiVodG1sX2U1MzU3YmYzOWZkZTQ2YTBiNzk4MmNkMDM3YTNjMjY1EgsSBxDLzJSQrgIYAZIBJAoKcHJvamVjdF9pZBIWQhQxNzQwMDU4NjQ0ODk3OTI2NjA3Mg&filename=&opi=89354086",
    "home": "https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ8Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpbCiVodG1sXzk4OGYyZDFiYTZlOTQxNjM5YzJjY2U3ZjZlMWRhZjM0EgsSBxDLzJSQrgIYAZIBJAoKcHJvamVjdF9pZBIWQhQxNzQwMDU4NjQ0ODk3OTI2NjA3Mg&filename=&opi=89354086",
    "onboarding1": "https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ8Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpbCiVodG1sXzY3MmViNDI3NjYyNTQxYmE4NDZhZDAyNmFjY2FjZmQyEgsSBxDLzJSQrgIYAZIBJAoKcHJvamVjdF9pZBIWQhQxNzQwMDU4NjQ0ODk3OTI2NjA3Mg&filename=&opi=89354086",
    "onboarding2": "https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ8Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpbCiVodG1sXzI4OWY4ZjY0NjRhNjQ5Y2Q4MzU2MmY2NDEyZTE3Yzg1EgsSBxDLzJSQrgIYAZIBJAoKcHJvamVjdF9pZBIWQhQxNzQwMDU4NjQ0ODk3OTI2NjA3Mg&filename=&opi=89354086",
    "onboarding3": "https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ8Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpbCiVodG1sX2JhZjA4Y2I3YTU3MzQ0YzY5N2M4ZjdjNTY3OTFhOGE3EgsSBxDLzJSQrgIYAZIBJAoKcHJvamVjdF9pZBIWQhQxNzQwMDU4NjQ0ODk3OTI2NjA3Mg&filename=&opi=89354086",
    "login": "https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ8Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpbCiVodG1sXzViZTg2NzZjMDQ0MTRmYTA5OTMxMDIwMDQxNGNjMDJiEgsSBxDLzJSQrgIYAZIBJAoKcHJvamVjdF9pZBIWQhQxNzQwMDU4NjQ0ODk3OTI2NjA3Mg&filename=&opi=89354086"
};

const dir = 'd:/projects/Dayn/designs';
if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });

Object.entries(urls).forEach(([key, url]) => {
    https.get(url, (res) => {
        let data = '';
        res.on('data', chunk => data += chunk);
        res.on('end', () => {
            fs.writeFileSync(path.join(dir, `${key}.html`), data);
        });
    });
});
