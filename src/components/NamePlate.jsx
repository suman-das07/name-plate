

const NamePlate = () => {
  return (
    <div className="h-screen flex items-center justify-center flex-col">
      <div className="animate-[float-up_4s_ease-in-out_infinite] flex items-center justify-center flex-col bg-linear-to-b from-gray-900 to-gray-600 px-[1.5vw] py-[3vh] drop-shadow-2xl rounded-[5px] border-3 border-yellow-600">
        <div className="flex justify-center items-center flex-col border border-yellow-600 px-[6vw] py-[5vh] rounded-[4px]">
          <h1 className="playfair-display uppercase text-5xl leading-[15vh] text-white">
            Giriveer Abhishek M G Hiremath
          </h1>
          <div className="w-34 border-b-2 border-amber-400"></div>

          <h2 className=" playfair-display uppercase text-3xl text-yellow-400 mt-6 tracking-[.15vw]">
            Senior Project Manager
          </h2>
          <h3 className="text-[1.6vw] playfair-display mt-3 text-gray-200 tracking-[.12vw]">
            Computer Science Engineering
          </h3>
        </div>
      </div>
    </div>
  );
}

export default NamePlate
