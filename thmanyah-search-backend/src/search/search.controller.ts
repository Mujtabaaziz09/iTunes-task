import { Controller, Get, Query } from '@nestjs/common';
import { SearchService } from './search.service';

@Controller('search')
export class SearchController {
    constructor(private readonly searchSerice: SearchService){}

    @Get()
    async search(@Query('term') term: string) {
        if (!term) return [];
        return this.searchSerice.searchAndSave(term);
    }
}
