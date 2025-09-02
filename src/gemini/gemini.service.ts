import { GoogleGenerativeAI } from '@google/generative-ai';
import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class GeminiService {
  private genAI:GoogleGenerativeAI;

  constructor(confinService:ConfigService) {
    const apiKey = confinService.getOrThrow('API_KEY');
    if (!apiKey) {
      throw new Error('API_KEY is not defined in environment variables');
    }
    this.genAI = new GoogleGenerativeAI(apiKey);
  }
  
  async generateText(prompt: string): Promise<string> {
    try{
      const model = this.genAI.getGenerativeModel({model:'gemini-2.5-flash-lite'});
      const response = await model.generateContent(prompt);
      return response.response.text()
    }
    catch(error){
        throw new InternalServerErrorException(`faled to generate content, ${error.message}`)
    }
  }
}
