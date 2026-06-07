to understamd Basic Commands and the conce[pts of containers and images and docker 

your company has created set of codes for their application on andriod and eant ti run command from a predefined busybox 
container on the system but your team does not know much about docker show them how to do the following with the help of the buay box conatinr itself 

fetch the busybox image from the docker registery and save it to your system 
run a docker container based on this image 
shaow all containers that are currently running 
delete images that you not longer need ..


Below is the same command list with its uses (short, exam-ready):

docker pull busybox

→ Downloads BusyBox image from Docker registry

docker images

→ Shows all images stored on the system

docker run -it busybox

→ Creates and runs a BusyBox container in interactive mode

exit

→ Stops the container and exits from it

docker ps

→ Displays only running containers

docker ps -a

→ Displays all containers (running + stopped)

docker rm <container_id>

→ Deletes a stopped container

docker rmi busybox

→ Deletes the BusyBox image

docker image prune

→ Removes all unused Docker images




