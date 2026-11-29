package com.resumeiq.controller;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.RequestMapping;

@Controller
public class SpaController {

    /**
     * Forwards all React Single Page Application client-side routes to index.html
     * so that HTML5 History API routing functions correctly upon direct browser access or reload.
     */
    @RequestMapping(value = {
        "/login",
        "/register",
        "/dashboard",
        "/upload",
        "/jobs",
        "/analysis/**",
        "/skills",
        "/improvements",
        "/interview-prep",
        "/history",
        "/profile",
        "/admin"
    })
    public String forwardSpaRoutes() {
        return "forward:/index.html";
    }
}
