"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const core_1 = require("@nestjs/core");
const app_module_1 = require("./app.module");
const microservices_1 = require("@nestjs/microservices");
async function bootstrap() {
    const app = await core_1.NestFactory.create(app_module_1.AppModule);
    app.connectMicroservice({
        transport: microservices_1.Transport.RMQ,
        options: {
            urls: [process.env.RABBITMQ_URI || 'amqp://user:password@localhost:5672'],
            queue: 'orders_queue',
            queueOptions: {
                durable: false
            },
        },
    });
    await app.startAllMicroservices();
    app.enableCors();
    await app.listen(3003);
    console.log(`Order Service is running on: ${await app.getUrl()}`);
}
bootstrap();
//# sourceMappingURL=main.js.map