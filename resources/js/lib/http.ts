import axios from "axios";

const http = axios.create({
    baseURL: "/api",
    headers: {
        "X-Requested-With": "XMLHttpRequest",
        "X-CSRF-TOKEN":
            document
                .querySelector('meta[name="csrf-token"]')
                ?.getAttribute("content") || "",
        Accept: "application/json",
    },
});

export default http;
