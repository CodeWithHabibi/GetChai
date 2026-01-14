import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <>
      <div className="flex justify-center flex-col items-center text-white h-[44vh] gap-4">
        <div className="font-bold text-5xl flex justify-center items-center ">Buy Me a Chai! <span>
          <img className="invertImg" src="/tea.gif" width={88} alt="tea"/></span></div>
        <p>
          A crowdfunding platform for creators to fund their projects.
        </p>
        <p>A place where your fans buy you a chai, Unless the power of your fans and got your projects funded.</p>
        <div>
          <Link href={"/login"}>
          <button
            type="button"
            className="text-white bg-gradient-to-br from-purple-600 to-blue-500 
          hover:bg-gradient-to-bl focus:ring-4 focus:outline-none 
          focus:ring-blue-300 dark:focus:ring-blue-800 font-medium 
          rounded-lg text-sm px-5 py-2.5 text-center me-2 mb-2"
          >
            Start Here
          </button></Link>
          <Link href="/about">
          <button
            type="button"
            className="text-white bg-gradient-to-br from-purple-600 to-blue-500 
          hover:bg-gradient-to-bl focus:ring-4 focus:outline-none 
          focus:ring-blue-300 dark:focus:ring-blue-800 font-medium 
          rounded-lg text-sm px-5 py-2.5 text-center me-2 mb-2"
          >
            Read More
          </button></Link>
        </div>
      </div>
      <div className="bg-white h-[1px] opacity-10"></div>
      <div className="text-white container mx-auto pb-32 pt-14">
        <h1 className="text-3xl font-bold text-center mb-14">Your Fans can buy you a chai</h1>
        <div className="flex gap-5 justify-around">
          <div className="item space-y-3 flex flex-col justif y-center items-center ">
            <img className="bg-slate-400 rounded-full p-2 text-black" width={85} src="/man.gif" alt="man" />
            <p className="font-bold" >Fans want to help</p>
            <p className="text-center">Your fans are available to support  you</p>
          </div>
          <div className="item space-y-3 flex flex-col justify-center items-center ">
            <img className="bg-slate-400 rounded-full p-2 text-black" width={85} src="/coin.gif" alt="coin" />
            <p className="font-bold" >Fans wants to contribute financially</p>
            <p className="text-center">Your fans are willing to contribute financially</p>
          </div>
          <div className="item space-y-3 flex flex-col justify-center items-center ">
            <img className="bg-slate-400 rounded-full p-2 text-black" width={85} src="/group.gif" alt="group" />
            <p className="font-bold">Fans want to collaborate</p>
            <p className="text-center">Your fans are raedy to collaborate with you</p>
          </div>
        </div>
      </div>
      <div className="bg-white h-1 opacity-10">
      </div>

      <div className="text-white container mx-auto pb-32 pt-14 flex flex-col items-center justify-center">
        <h2 className="text-3xl font-bold text-center mb-14">Learn more about us</h2>
        {/* Responsive youtube embed  */}
        <div className="w-[90%] h-[40vh] md:w-[50%] md:h-[40vh] lg:w-[50%] lg:h-[40vh] xl:w-[50%] xl:h-[40vh]">
          <iframe className="w-full h-full" src="https://www.youtube.com/embed/_iERz3f27oQ?si=Lpna4DC9ZxDfCQaj" title="YouTube video player" frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen></iframe>

          </div>
      
      </div>
    </>
  );
}



