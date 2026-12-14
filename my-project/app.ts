export{}
//question 1

class User{
  private id:number;
    public name:string;
    public email:string;
    private password:string;
    public phone:string;
   public age:number=18;
   private notebook:NoteBook[]=[]
   constructor(id:number,name:string,email:string,password:string,phone:string,age:number){
    this.id=id;
    this.name=name;
    this.email=email;
    this.password=password;
    this.phone=phone;
    this.age=age
   }
   public get iduser():number{return this.id}

   public get username():string{return this.name}
   public set username(value:string){this.name=value}
    
    public get useremail():string{return this.email}
   public set useremail(value:string){this.email=value}

 public get passworduser():string{return this.name}
   public set passworduser(value:string){this.password=value}

 public get phoneuser():string{return this.phone}
   public set phoneuser(value:string){this.phone=value}

    public get agename():number{return this.age}

public addnotebook(notebook:NoteBook):void{
    this.notebook.push(notebook)
}


   public set agename(value:number){
    if(value>=18 && value<=60){
        this.age=value
    }else{
        throw new Error("age must between 18 and 60")
    }
   }

public displayinfo():void{
    console.log(`id ${this.id}`);
    console.log(`name ${this.name}`);
    console.log(`email${this.email}`);
    console.log(`phone${this.phone}`);
    console.log(`age${this.age}`); 
    
}

//const user1=new User(1,"ahmedALI","AHMED@gmail.com","1233545","01102345678",25)
//user1.displayinfo()
}
const user1=new User(1,"ahmedALI","AHMED@gmail.com","1233545","01102345678",25)
user1.displayinfo()


// question 2
class Admin extends User{
    public notes:string[]=[]
   constructor(id:number,name:string,email:string,password:string,phone:string,age:number){
    
        super(id,name,email,password,phone,age)
       // this.notes=notes
    }

    public managenotes(note:string):void{
        this.notes.push(note)
        console.log(this.notes);
        
    }
}
const admin1=new Admin(2,"sara","sara@gmail.com","12334456","01233456789",22)
admin1.displayinfo()
admin1.managenotes("Review User")

// question 3
class Note {
    private id:number
    public title:string
    public content:string
    private userId:User
    constructor(id:number,title:string,content:string,userId:User){
        this.id=id
        this.title=title
        this.content=content
        this.userId=userId
    }
    public  getId():number{return this.id}
    public getAuthor():User{return this.userId}

    public perview():string{
        return this.content
   
    }
}
const note1=new Note(1,"meeting","tomorrow deadline of assigment ts",user1)
 console.log(note1.perview())
 user1.displayinfo()


 //question 4

 class NoteBook{
    public notes:Note[]=[]
    public addNote(id:number,title:string,content:string,userId:User):void{
        this.notes.push(new Note(id,title,content,userId))
    }
    public removeNote(id:number):void{
        this.notes=this.notes.filter(n=>n.getId()!==id)
    }
 }
 const notebook1=new NoteBook()
 notebook1.addNote(1,"metting","tommrow in 6pm",user1)
 console.log(notebook1);
 notebook1.removeNote(1)
 console.log(notebook1);
 

 //question 5
 //class user معمول فوق فى 

 //question 6
 //معمول فى class Note

 //question 7
 class DataStorage1 <T> {
 public data:T
 public items:T[]=[]
 constructor(data:T){
    this.data=data
 }
 public getdata():T{return this.data}
 public setdata(data:T):void{this.data=data}

 public additem(item:T):void{this.items.push(item)}

 public removeitem(item:T):void{this.items=this.items.filter(i=>i!=item)}
 
 public getallitems():T[]{return this.items}
 
 }
 

//const s1=new DataStorage1<string>();
//s1.additem("a")
//s1.additem("b")
//s1.additem("c")
//s1.removeitem("c")
//console.log(s1.getallitems());
