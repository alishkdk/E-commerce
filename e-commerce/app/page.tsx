import Image from "next/image";
import NavBar from "./UI/NavBar/page";
import ProductCard from "./component/ProductCard/page";
import Productcard from "./component/ProductCard/page";

export default function Home() {
  return (
  <>
  <NavBar />
    <div className="max-w-full mx-auto mt-10">
  <Productcard/>
  </div>
  </>
  );
}
