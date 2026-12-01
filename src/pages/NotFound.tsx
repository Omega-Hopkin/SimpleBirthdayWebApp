import { ClayCard } from "@/components/UI/ClayCard"
import image404 from "@/assets/images/404.webp" 

function NotFound() {
    return ( 
        <>
            <ClayCard className="m-4 min-h-[calc(100vh-2.29rem)] flex flex-col items-center justify-center"> 
                <h1 className="text-4xl font-bold text-center font-[Poppins]">Page Not Found</h1>

                <img src={image404} alt="404_image" className="w-1/2 h-auto mx-auto" />
            </ClayCard>
        </>
    );
}

export default NotFound;