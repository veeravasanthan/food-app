import { MiddlewareConsumer, Module, NestModule, RequestMethod } from '@nestjs/common';
import { createProxyMiddleware } from 'http-proxy-middleware';
import { AppController } from './app.controller';
import { AppService } from './app.service';

@Module({
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    const restreamBody = (proxyReq: any, req: any) => {
      if (req.body && Object.keys(req.body).length > 0) {
        const bodyData = JSON.stringify(req.body);
        proxyReq.setHeader('Content-Type', 'application/json');
        proxyReq.setHeader('Content-Length', Buffer.byteLength(bodyData));
        proxyReq.write(bodyData);
      }
    };

    const loggerMiddleware = (req: any, res: any, next: any) => {
      console.log(`[API Gateway] ${req.method} ${req.originalUrl} (internal: ${req.url}) -> Proxying...`);
      next();
    };

    // Apply logger to all routes
    consumer.apply(loggerMiddleware).forRoutes('*');

    // User Service
    consumer
      .apply(
        createProxyMiddleware({
          target: 'http://localhost:3001',
          changeOrigin: true,
          pathFilter: (path: string, req: any) => req.originalUrl.startsWith('/auth') || req.originalUrl.startsWith('/users'),
          pathRewrite: (path: string, req: any) => req.originalUrl,
          on: {
            proxyReq: (proxyReq: any, req: any) => {
              restreamBody(proxyReq, req);
              console.log(`[API Gateway] Proxying to User Service: ${proxyReq.method} ${proxyReq.path}`);
            },
            proxyRes: (proxyRes, req: any, res) => {
              console.log(`[API Gateway] Received ${proxyRes.statusCode} from User Service for ${req.url}`);
            },
            error: (err, req: any, res: any) => {
              console.error(`[API Gateway] Error proxying to User Service:`, err);
            }
          },
        }),
      )
      .forRoutes('*');

    // Restaurant Service
    consumer
      .apply(
        createProxyMiddleware({
          target: 'http://localhost:3002',
          changeOrigin: true,
          pathFilter: (path: string, req: any) => req.originalUrl.startsWith('/restaurants'),
          pathRewrite: (path: string, req: any) => req.originalUrl,
          on: {
            proxyReq: (proxyReq: any, req: any) => {
              restreamBody(proxyReq, req);
              console.log(`[API Gateway] Proxying to Restaurant Service: ${proxyReq.method} ${proxyReq.path}`);
            },
            proxyRes: (proxyRes, req: any, res) => {
              console.log(`[API Gateway] Received ${proxyRes.statusCode} from Restaurant Service for ${req.url}`);
            },
            error: (err, req: any, res: any) => {
              console.error(`[API Gateway] Error proxying to Restaurant Service:`, err);
            }
          },
        }),
      )
      .forRoutes('*');

    // Order & Cart Service
    consumer
      .apply(
        createProxyMiddleware({
          target: 'http://localhost:3003',
          changeOrigin: true,
          pathFilter: (path: string, req: any) => req.originalUrl.startsWith('/orders') || req.originalUrl.startsWith('/cart'),
          pathRewrite: (path: string, req: any) => req.originalUrl,
          on: {
            proxyReq: (proxyReq: any, req: any) => {
              restreamBody(proxyReq, req);
              console.log(`[API Gateway] Proxying to Order/Cart Service: ${proxyReq.method} ${proxyReq.path}`);
            },
            proxyRes: (proxyRes, req: any, res) => {
              console.log(`[API Gateway] Received ${proxyRes.statusCode} from Order/Cart Service for ${req.url}`);
            },
            error: (err, req: any, res: any) => {
              console.error(`[API Gateway] Error proxying to Order/Cart Service:`, err);
            }
          },
        }),
      )
      .forRoutes('*');

    // Delivery Service
    consumer
      .apply(
        createProxyMiddleware({
          target: 'http://localhost:3004',
          changeOrigin: true,
          pathFilter: (path: string, req: any) => req.originalUrl.startsWith('/deliveries'),
          pathRewrite: (path: string, req: any) => req.originalUrl,
          on: {
            proxyReq: (proxyReq: any, req: any) => {
              restreamBody(proxyReq, req);
              console.log(`[API Gateway] Proxying to Delivery Service: ${proxyReq.method} ${proxyReq.path}`);
            },
            proxyRes: (proxyRes, req: any, res) => {
              console.log(`[API Gateway] Received ${proxyRes.statusCode} from Delivery Service for ${req.url}`);
            },
            error: (err, req: any, res: any) => {
              console.error(`[API Gateway] Error proxying to Delivery Service:`, err);
            }
          },
        }),
      )
      .forRoutes('*');
  }
}
