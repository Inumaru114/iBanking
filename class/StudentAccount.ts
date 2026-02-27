import { iBankingAccount } from "./iBankingAccount"

export class StudentAccount extends iBankingAccount {

    constructor(name: string, accountNumber: number){
        super(name, accountNumber)    
    }

    deposit = (value: number): boolean => {
        if(this.isActive()){
            this.setBalance(this.getBalance() + value + 10)
            console.log('Depósito feito com sucesso! Você recebeu um bônus de 10 reais por ser estudante!')
            return true
        }
        return false
    }

    }