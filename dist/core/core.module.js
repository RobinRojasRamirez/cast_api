"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CoreModule = void 0;
const axios_1 = require("@nestjs/axios");
const common_1 = require("@nestjs/common");
const cats_use_case_1 = require("./application/cats-use-cases/cats.use-case");
const image_use_cate_1 = require("./application/cats-use-cases/image.use-cate");
let CoreModule = class CoreModule {
};
exports.CoreModule = CoreModule;
exports.CoreModule = CoreModule = __decorate([
    (0, common_1.Module)({
        imports: [axios_1.HttpModule],
        providers: [cats_use_case_1.CatsUseCase, image_use_cate_1.ImageUseCase],
        exports: [cats_use_case_1.CatsUseCase, image_use_cate_1.ImageUseCase]
    })
], CoreModule);
//# sourceMappingURL=core.module.js.map