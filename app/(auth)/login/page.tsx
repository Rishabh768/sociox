import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs"

import RegisterComponent from "@/components/RegisterComponent"
import LoginComponent from "@/components/LoginComponent"


export default function Login() {
  return (
    <div className="flex h-screen w-full items-center justify-center">
    <div className="flex w-full max-w-sm flex-col gap-6">
      <Tabs defaultValue="signin" className="w-full">
        <TabsList className="w-full">
          <TabsTrigger  value="signin">Login</TabsTrigger>
          <TabsTrigger value="signup">Register</TabsTrigger>
        </TabsList>

        <TabsContent value="signin">
           <LoginComponent/>
        </TabsContent>

        <TabsContent value="signup">
          <RegisterComponent/>
        </TabsContent>
      </Tabs>
    </div>
    </div>
  )
}
