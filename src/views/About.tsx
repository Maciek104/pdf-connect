function About() {
  return (
    <div className="flex flex-col flex-1 min-w-0 h-full bg-gray-600 p-4">
      <div className="
        flex 
        flex-col 
        gap-4
        min-w-0  
        bg-gray-700 
        p-4
        rounded-lg">
          <h1 className="text-xl font-bold text-purple-100">About</h1>
          <p className="text-purple-100">
            PDF Connect is an application designed to make working with PDF documents simple and convenient. It allows users to combine multiple PDF files into a single document quickly and easily.        
          </p>
      </div>
    </div>
  );
}

export default About;