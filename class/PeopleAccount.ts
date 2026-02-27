import { iBankingAccount } from "./iBankingAccount"

export class PeopleAccount extends iBankingAccount {
  private doc_id: number

  constructor(doc_id: number, name: string, accountNumber: number){
    super(name, accountNumber)
    this.doc_id = doc_id
  }
}