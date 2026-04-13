import { useSelector } from "react-redux";
import DashBoardLayout from "../../components/DashBoardLayout";
import { useEffect, useState } from "react";
import axiosInstance from "../../utils/axiosInstance";
import moment from "moment";
import { useNavigate } from "react-router-dom";
import RecentTask from "../../components/RecentTask";
import CustomPieChart from "../../components/CustomPieChart";
import CustomBarChart from "../../components/CustomBarChart";


const COLORS=["#FF6384","#36A2EB","#FFCE56"]

const DashBoard = () => {
  const { currentUser } = useSelector((state) => state.user); //for understanding who is log in ,is base par ham dashboard pe kam karenge

  const [dashboardData, setDashboardData] = useState(null);
  const [pieChartData, setPieChartData] = useState([]);
  const [barChartData, setBarChartData] = useState([]);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();




  //Prepare data for Pie Chart.
  const prepareChartData=(data)=>{
    const taskDistribution =data?.taskDistribution || null 
    const taskPriorityLevel=data?.taskPriorityLevel || null

    const taskDistributionData=[
      {status:"Pending",count:taskDistribution?.Pending ||0},
      {status:"In Progress",count:taskDistribution?.InProgress ||0},
      {status:"Completed",count:taskDistribution?.Completed ||0}
    ]

    setPieChartData(taskDistributionData)


    const taskPriorityLevelData=[
      {priority:"Low",count:taskPriorityLevel?.Low || 0},
      {priority:"High",count:taskPriorityLevel?.High || 0},
      {priority:"Medium",count:taskPriorityLevel?.Medium || 0},

    ]
    setBarChartData(taskPriorityLevelData)

  }



  const getDashBoardData = async () => {
    
    try {
      setLoading(true);
      const response = await axiosInstance.get("/tasks/dashboard-data");

      // console.log("API success");
      // console.log("Response:", response);
      // console.log("Response data:", response.data);

      if (response.data) {
        setDashboardData(response.data);
        prepareChartData(response.data?.charts || null)
      }
    } catch (error) {
      console.log("Dashboard error full:", error);
      console.log("Dashboard error status:", error.response?.status);
      console.log("Dashboard error data:", error.response?.data);
      console.log("Dashboard error message:", error.message);
    } finally {
      setLoading(false);
    }
  };

  console.log("Component rendered");

  useEffect(() => {
    console.log("useEffect called");
    getDashBoardData();

    return () => {};
  }, []);

  return (
    <DashBoardLayout activeMenu={"DashBoard"}>
      <div className="p-6 space-y-6">
        <div className="bg-blue-500 rounded-xl p-6 shadow-lg text-white">
          <div className="flex flex-col md:flex-row mg:item-center md:justify-between">
            <div>
              <h2 className="text-2xl font-semibold mb-2">
                Welcome {currentUser.name}
              </h2>
              <p className="text-gray-200">
                {moment().format("dddd Do MMMM YYYY")}
              </p>
            </div>

            <div className="mt-4 md:mt-0">
              <button
                onClick={() => navigate("/admin/create-task")}
                className="px-4 py-1 bg-white text-blue-600 rounded-xl cursor-pointer"
              >
                Create New Task
              </button>
            </div>
          </div>
        </div>

        {dashboardData && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-xl shadow-md border-l-4 border-blue-600">
              <h3 className="text-gray-500 text-sm font-medium">Total Task</h3>
              <p className="text-3xl font-bold text-gray-800 mt-2">
                {dashboardData?.charts?.taskDistribution?.All || 0}
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-md border-l-4 border-green-600">
              <h3 className="text-gray-500 text-sm font-medium">
                Completed Task
              </h3>
              <p className="text-3xl font-bold text-gray-800 mt-2">
                {dashboardData?.charts?.taskDistribution?.Completed || 0}
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-md border-l-4 border-yellow-600">
              <h3 className="text-gray-500 text-sm font-medium">In Progress</h3>
              <p className="text-3xl font-bold text-gray-800 mt-2">
                {dashboardData?.charts?.taskDistribution?.InProgress || 0}
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-md border-l-4 border-red-600">
              <h3 className="text-gray-500 text-sm font-medium">
                Pending Task
              </h3>
              <p className="text-3xl font-bold text-gray-800 mt-2">
                {dashboardData?.charts?.taskDistribution?.Pending || 0}
              </p>
            </div>
          </div>
        )}


        {/** We are Creating Chart Section Here */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 text-center">
          <div className="bg-white p-6 rounded-xl">
            <h3 className="text-lg font-semibold text-gray-800 mb-6">Task Distribution</h3>
            <CustomPieChart data={pieChartData} label="Total Balance" colors={COLORS}/>
          </div>

          <div className="bg-white p-6 rounded-xl">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Task Priority Level</h3>
            <CustomBarChart data={barChartData}/>
          </div>

        </div>



        {/** We are Creating Recent Task Section Here */}
        <RecentTask task={dashboardData?.recentTasks} />
      </div>
    </DashBoardLayout>
  );
};

export default DashBoard;
