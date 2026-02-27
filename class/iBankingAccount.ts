export abstract class iBankingAccount {
  private readonly name: string
  private readonly accountNumber: number
  private balance: number = 0
  private status: boolean = true

  constructor(name: string, accountNumber: number){
    this.name = name
    this.accountNumber = accountNumber
  }

  getName = (): string => {
    return this.name
  }

  deposit = (value: number): boolean => {
    if(this.validateStatus()){
      this.balance += value
      console.log('Depósito realizado com sucesso!')
      return true
    }
    return false
  }

  withdraw = (value: number): boolean => {
    if(this.validateStatus() && this.balance >= value){
      this.balance -= value
      console.log('Saque realizado com sucesso!')
      return true
    }
    console.log('Saque não realizado!')
    return false
  }

  getBalance = (): number => {
    return this.balance
  }

  setBalance = (value: number): void => {
    this.balance = value
  }

  private validateStatus = (): boolean => {
    if (this.status) {
      return this.status
    }

    throw new Error('Conta inválida')
  }

  public isActive(): boolean {
    return this.validateStatus();
  }

}
