import useFetch from "./CustomHook";

function Home() {
    const {data,loading,error}=useFetch("https://jsonplaceholder.typicode.com/users");

    if(loading) return <p>جاري التحميل...</p>
    if(error) return <p>{error}</p>

    return(
        <ul>
            {data?.map((user)=> <li key={user.id}>{user.name}</li>)}
        </ul>
    )
}
export default Home;