function Home() {
 return(
   
    <div className="max-w-4xl mx-auto flex flex-col items-center justify-center px-4 py-8">
      <div className="text-center w-full mb-8">
        <h1 className="text-3xl font-bold text-gray-900">
          Student Portal
        </h1>
      </div>
      
      <div className="w-full max-md ">
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl text-center font-semibold text-gray-800 mb-3">
            Here's what you can do:
          </h2>
          
          <div className="space-y-1 text-center
           text-gray-600">
            <p>• View course details</p>
            <p>• Available courses</p>
            <p>• Enrolled courses</p>
            <p>• Students per course</p>
            <p>• Change sections</p>
          </div>
        </div>
      </div>
    </div>
  );
 
  }
  
  export default Home;