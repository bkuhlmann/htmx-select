"use strict";

(function() {
  htmx.registerExtension("select", {
    htmx_config_request: (element, detail) => {
      const isString = (value) => typeof value === "string";
      const get = element.dataset.hxGet || element.getAttribute("hx-get") || "";
      const requestable = isString(get);

      if (element.tagName !== "SELECT" || !requestable) return;

      const value = element.value;
      const path = new URL(get, document.baseURI).href;
      const body = detail.ctx.request.body;

      detail.ctx.request.action = value ? new URL(value, path).href : path;

      if (body && typeof body.delete === "function" && element.name) {
        body.delete(element.name);
      }
    }
  });
})();
