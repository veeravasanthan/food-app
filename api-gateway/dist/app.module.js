"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const http_proxy_middleware_1 = require("http-proxy-middleware");
const app_controller_1 = require("./app.controller");
const app_service_1 = require("./app.service");
let AppModule = class AppModule {
    configure(consumer) {
        const restreamBody = (proxyReq, req) => {
            if (req.body && Object.keys(req.body).length > 0) {
                const bodyData = JSON.stringify(req.body);
                proxyReq.setHeader('Content-Type', 'application/json');
                proxyReq.setHeader('Content-Length', Buffer.byteLength(bodyData));
                proxyReq.write(bodyData);
            }
        };
        const loggerMiddleware = (req, res, next) => {
            console.log(`[API Gateway] ${req.method} ${req.originalUrl} (internal: ${req.url}) -> Proxying...`);
            next();
        };
        consumer.apply(loggerMiddleware).forRoutes('*');
        consumer
            .apply((0, http_proxy_middleware_1.createProxyMiddleware)({
            target: 'http://localhost:3001',
            changeOrigin: true,
            pathFilter: (path, req) => req.originalUrl.startsWith('/auth') || req.originalUrl.startsWith('/users'),
            pathRewrite: (path, req) => req.originalUrl,
            on: {
                proxyReq: (proxyReq, req) => {
                    restreamBody(proxyReq, req);
                    console.log(`[API Gateway] Proxying to User Service: ${proxyReq.method} ${proxyReq.path}`);
                },
                proxyRes: (proxyRes, req, res) => {
                    console.log(`[API Gateway] Received ${proxyRes.statusCode} from User Service for ${req.url}`);
                },
                error: (err, req, res) => {
                    console.error(`[API Gateway] Error proxying to User Service:`, err);
                }
            },
        }))
            .forRoutes('*');
        consumer
            .apply((0, http_proxy_middleware_1.createProxyMiddleware)({
            target: 'http://localhost:3002',
            changeOrigin: true,
            pathFilter: (path, req) => req.originalUrl.startsWith('/restaurants'),
            pathRewrite: (path, req) => req.originalUrl,
            on: {
                proxyReq: (proxyReq, req) => {
                    restreamBody(proxyReq, req);
                    console.log(`[API Gateway] Proxying to Restaurant Service: ${proxyReq.method} ${proxyReq.path}`);
                },
                proxyRes: (proxyRes, req, res) => {
                    console.log(`[API Gateway] Received ${proxyRes.statusCode} from Restaurant Service for ${req.url}`);
                },
                error: (err, req, res) => {
                    console.error(`[API Gateway] Error proxying to Restaurant Service:`, err);
                }
            },
        }))
            .forRoutes('*');
        consumer
            .apply((0, http_proxy_middleware_1.createProxyMiddleware)({
            target: 'http://localhost:3003',
            changeOrigin: true,
            pathFilter: (path, req) => req.originalUrl.startsWith('/orders') || req.originalUrl.startsWith('/cart'),
            pathRewrite: (path, req) => req.originalUrl,
            on: {
                proxyReq: (proxyReq, req) => {
                    restreamBody(proxyReq, req);
                    console.log(`[API Gateway] Proxying to Order/Cart Service: ${proxyReq.method} ${proxyReq.path}`);
                },
                proxyRes: (proxyRes, req, res) => {
                    console.log(`[API Gateway] Received ${proxyRes.statusCode} from Order/Cart Service for ${req.url}`);
                },
                error: (err, req, res) => {
                    console.error(`[API Gateway] Error proxying to Order/Cart Service:`, err);
                }
            },
        }))
            .forRoutes('*');
        consumer
            .apply((0, http_proxy_middleware_1.createProxyMiddleware)({
            target: 'http://localhost:3004',
            changeOrigin: true,
            pathFilter: (path, req) => req.originalUrl.startsWith('/deliveries'),
            pathRewrite: (path, req) => req.originalUrl,
            on: {
                proxyReq: (proxyReq, req) => {
                    restreamBody(proxyReq, req);
                    console.log(`[API Gateway] Proxying to Delivery Service: ${proxyReq.method} ${proxyReq.path}`);
                },
                proxyRes: (proxyRes, req, res) => {
                    console.log(`[API Gateway] Received ${proxyRes.statusCode} from Delivery Service for ${req.url}`);
                },
                error: (err, req, res) => {
                    console.error(`[API Gateway] Error proxying to Delivery Service:`, err);
                }
            },
        }))
            .forRoutes('*');
    }
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        controllers: [app_controller_1.AppController],
        providers: [app_service_1.AppService],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map