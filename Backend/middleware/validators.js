import {body} from "express-validator";

const donateValidator = [
  body('amount').isFloat({ gt: 0 }).withMessage('Amount must be > 0'),
  body('donorEmail').optional().isEmail().withMessage('Invalid email'),
  body('donorPhone').optional().isMobilePhone('any').withMessage('Invalid phoneno'),
  // 80G receipt: PAN and address become required
  body('donorPan').if(body('want80G').equals('true')).trim().toUpperCase().matches(/^[A-Z]{5}[0-9]{4}[A-Z]$/).withMessage('Invalid PAN'),
  body('donorAddress').if(body('want80G').equals('true')).trim().isLength({ min: 1, max: 300 }).withMessage('Address is required')
];


export default donateValidator;