import {bookdata} from './data/bookdata'
function MyBook(props){
    return(
        <div className="container bg-success text-info p-5 m-5 w-50">
        <h2>My Book </h2>
        <p>Country is {props.country}</p>
        <p>Publication is {props.publication}</p>
       
    {bookdata.map((book) =>
        <p>{book.isbn}- {book.author}-- {book.cost}</p>)}
 </div>
    )
}

export default MyBook;