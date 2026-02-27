import { iBankingAccount } from "./iBankingAccount"

export class CompanyAccount extends iBankingAccount {

  constructor(name: string, accountNumber: number){
    super(name, accountNumber)
  }

  getLoan = (value: number): boolean => {
    if(this.isActive()){
      this.setBalance(this.getBalance() + value)
      console.log('Voce pegou um empréstimo')

      return true
    }

    return false
  }
}
