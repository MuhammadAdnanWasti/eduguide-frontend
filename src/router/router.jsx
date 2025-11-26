import {
  createBrowserRouter
} from "react-router";
import MainLayout from "../layout/MainLayout";
import Home from "../pages/Home";
import Auth from "../layout/Auth";
import Login from "../auth/Login";
import Register from "../auth/Register";
import Blogs from "../pages/Blogs";
import BlogDetails from "../pages/BlogDetails";
import MyProfile from "../Dashboard/MyProfile";
import PrivateRoute from "./PrivateRoute";
import StudentRoute from "./StudentRoute";
import DashboardLayout from "../layout/DashboardLayout";
import Assignments from "../Dashboard/Assignments";
import HelpSupport from "../pages/HelpSupport";
import CheckAssignment from "../Dashboard/CheckAssignment";
import Results from "../Dashboard/Results";
import AdminLayout from "../layout/AdminLayout";
import AdminRoute from "./AdminRoute";
import AdminDashboard from "../Admin/AdminDashboard";
import Teachers from "../Admin/Teachers";
import Students from "../Admin/Students";
import Courses from "../pages/Courses";
import CourseDetails from "../pages/CourseDetails";
import ManageCourses from "../Admin/ManageCourses";
import ManageEnrollments from "../Admin/ManageEnrollments";
import ApprovedCourses from "../Dashboard/ApprovedCourses";
import PendingCourses from "../Dashboard/PendingCourses";
import AdminAnnouncements from "../Admin/Announcements";
import DashboardAnnouncements from "../Dashboard/Announcements";
import CareerAdvice from "../pages/CareerAdvice";
import PracticeExam from "../pages/PracticeExam";
import PracticeExamResults from "../Dashboard/PracticeExamResults";
import DoubtSolver from "../pages/DoubtSolver";
import PreviousDoubts from "../Dashboard/PreviousDoubts";

export let router = createBrowserRouter([
  {
     path: "/",
    Component:MainLayout,
    children:[
        {index:true, Component:Home},
         {
          path:'help',
          Component:HelpSupport,
           
        },
         {
          path:'blogs',
          Component:Blogs,
           loader: () => fetch("/blogs.json")
        },
        {
              path: "blogs/:id",
      Component: BlogDetails,
      loader: () => fetch("/blogs.json")
        },
        {
          path: 'courses',
          Component: Courses
        },
        {
          path: 'courses/:id',
          element: <PrivateRoute><CourseDetails /></PrivateRoute>
        },
        {
          path: 'career-advice',
          element: <PrivateRoute><CareerAdvice /></PrivateRoute>
        },
        {
          path: 'practice-exam',
          element: <StudentRoute><PracticeExam /></StudentRoute>
        },
        {
          path: 'doubt-solver',
          element: <StudentRoute><DoubtSolver /></StudentRoute>
        }
    ]
  }, {
    path: "/auth",
    Component: Auth,
    children:[
      {
path:'/auth/login',
Component:Login
},
      {
path:'/auth/register',
Component: Register

}
    ]
  },
  {
    path:'dashboard',
    element:<PrivateRoute><DashboardLayout /></PrivateRoute>,
    children:[
      {
        index: true,
        Component: MyProfile
      },
      {
        path: 'overview',
        Component: () => <div>Overview Page</div>
      },
       {
        path: 'assignments',
        Component: Assignments
      },
      {
        path: 'announcements',
        Component: DashboardAnnouncements
      },
      {
        path: 'settings',
        Component: () => <div>Settings Page</div>
      },
      // Student routes
      {
        path: 'my-courses',
        Component: () => <div>My Courses</div>
      },
      {
        path: 'results',
        Component: Results
      },
      {
        path: 'approved-courses',
        Component: ApprovedCourses
      },
      {
        path: 'pending-courses',
        Component: PendingCourses
      },
      {
        path: 'practice-exam-results',
        Component: PracticeExamResults
      },
      {
        path: 'previous-doubts',
        Component: PreviousDoubts
      },
      {
        path: 'progress',
        Component: () => <div>Progress</div>
      },
      // Teacher routes
      {
        path: 'manage-courses',
        Component: () => <div>Manage Courses</div>
      },
      {
        path: 'students',
        Component: () => <div>Students</div>
      },
      {
        path: 'check-assignments',
        Component: CheckAssignment
      },
      {
        path: 'analytics',
        Component: () => <div>Analytics</div>
      }
    ]
  },
  {
    path: 'admin',
    element: <AdminRoute><AdminLayout /></AdminRoute>,
    children: [
      {
        index: true,
        Component: AdminDashboard
      },
      {
        path: 'teachers',
        Component: Teachers
      },
      {
        path: 'students',
        Component: Students
      },
      {
        path: 'manage-courses',
        Component: ManageCourses
      },
      {
        path: 'manage-enrollments',
        Component: ManageEnrollments
      },
      {
        path: 'announcements',
        Component: AdminAnnouncements
      },
      {
        path: 'settings',
        Component: () => <div>Admin Settings</div>
      }
    ]
  }
]);