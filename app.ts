import { CompanyAccount } from './class/CompanyAccount'
import { PeopleAccount } from './class/PeopleAccount'
import { StudentAccount } from './class/StudentAccount'

const Nath: PeopleAccount = new PeopleAccount(1, 'Nath', 10)
console.log(Nath)

Nath.deposit(10000)
console.log(Nath.getBalance())

Nath.withdraw(555)
console.log(Nath.getBalance())


const RBM: CompanyAccount = new CompanyAccount('DIO', 20)
console.log(RBM)

RBM.deposit(100000)
console.log(RBM.getBalance())

RBM.getLoan(50000)
console.log(RBM.getBalance())

const Vitor: StudentAccount = new StudentAccount('Vitor', 25)
console.log(Vitor)

Vitor.deposit(100)
console.log(Vitor.getBalance())

