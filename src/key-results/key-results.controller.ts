import {Controller, Body, Post, Get} from '@nestjs/common';
import {KeyResultsService} from "./key-results.service";
import {type OkrTypeDto} from "../types/okr-types";

@Controller('key-results')
export class KeyResultsController {
    constructor(private readonly keyResultsService: KeyResultsService) {

    }

    @Post("/addOkr")
    addOKRController(@Body() okrDto : OkrTypeDto){
        return this.keyResultsService.addOkrService(okrDto);
    }

    @Get("/getAll")
    getAllOkrController(){
        return this.keyResultsService.getAllOkrService();
    }

}
