import Layout from "../components/Layout";
import Header from "../components/header";
import BookList from "../components/BookList";

const Home = () => {
    return ( 
    <>
      <h1>Opdracht 1 - Books</h1>

      <Layout>
        <Header />

        <BookList />
      </Layout>
    </>
);
}
 
export default Home;    