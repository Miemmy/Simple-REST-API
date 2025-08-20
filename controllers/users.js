import {v4 as uuidv4} from "uuid"
let Users=[]

 export function getUser(req,res){
    res.send(Users)
    console.log("Done")
}

export function createUser (req,res){

    console.log(req.body)
    const newUser=req.body


    const userWithId= {...newUser,id:uuidv4()}
    Users.push(userWithId)
    res.send(`User with name ${newUser.firstName} has been added to the DATABASE`)

}
export function getUserById (req,res){
    const {id}=req.params
    console.log(id)
    const foundUser=Users.find(user=>user.id===id)
    console.log(foundUser)
    res.send(foundUser)
}


export function deleteUser (req,res){
    const {id}=req.params
    Users=Users.filter(user=>user.id!==id)
    res.send(`User with name id:${id} has been deleted`)
}

export function updateUser(req,res){
    const {id}=req.params
    const {firstName, lastName,age}=req.body
    const foundUser=Users.find(user=>user.id===id)

    if(firstName)foundUser.firstName=firstName
    if(lastName)foundUser.lastName=lastName
    if(age)foundUser.age=age

    res.send(`User with id:${id} has been updated`)
}