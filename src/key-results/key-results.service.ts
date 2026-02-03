import { Injectable } from '@nestjs/common';
import {OkrTypeDto} from "../types/okr-types";

@Injectable()
export class KeyResultsService {
    okrList: OkrTypeDto[] = [];
    addOkrService(okrDto: OkrTypeDto) {
        this.okrList.push(okrDto);
        return {"message":"Added successfully!",okrList:this.okrList};
    }

    getAllOkrService(){
        return {"message":"Fetch successfull!",okrList:this.okrList};
    }
}
