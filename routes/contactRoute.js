import express from 'express'
import { deleteById, getAllContact, getContactById, newcontact, updateContactById } from '../controllers/contact.js'
import { isAuth } from '../auth/auth.js';

const route = express.Router();

route.post('/new',isAuth,newcontact);
route.get('/all',getAllContact);
route.get('/:id',getContactById);
route.put('/:id',isAuth,updateContactById);
route.delete('/:id',isAuth,deleteById);
export default route;