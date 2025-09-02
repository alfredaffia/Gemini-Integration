import { BadRequestException, Controller, Get, Query } from '@nestjs/common';
import { GeminiService } from './gemini.service';

@Controller('gemini')
export class GeminiController {
    constructor(
        private readonly geminiService:GeminiService
    ){}

    @Get('generate')
    async generateText(@Query('prompt') prompt: string):Promise<{response:String}>{
        if(!prompt){
            throw new BadRequestException('prompt query parameter is required')
        }
        const response = await this.geminiService.generateText(prompt);
        return {response};
    }
}
