export interface CreateTableUseCase{
    execute: (options: CrateTableOptions) => string;
}

export interface CrateTableOptions{ 
    base: number;
    limit?: number;
}

export class CreateTable implements CreateTableUseCase{ 

    constructor(
        // DI - Dependency Injection
    ){}

    execute({base, limit = 10} : CrateTableOptions ){

        let outputMessage = '';
        for(let i = 1; i <= limit; i++){
            outputMessage += `${base} x ${i} = ${base * i}\n`
        }

        return outputMessage;
    }

}