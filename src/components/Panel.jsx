import styles from '../styles/Panel.module.css'
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTrigger,
} from "@/components/ui/drawer"
import createPersistent from 'solid-persistent'
import { Button } from '@/components/ui/button';
import { useJaxxerContext } from '../utils/context';

function Panel(props) {
  const [ store ] = useJaxxerContext()
  const persistedContent = createPersistent(() => {
    return <>this is persisted</>
  })


  return <>
    <Drawer>
      <DrawerTrigger>Open</DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerDescription>This action cannot be undone.</DrawerDescription>
        </DrawerHeader>
          {persistedContent()}
        <DrawerFooter>
          <Button>Submit</Button>
          <DrawerClose>
            <Button variant="outline">Cancel</Button>
          </DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  </>;
}

export default Panel;
 