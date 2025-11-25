import { BaseController, ControllerHandler } from '../../shared/utils/response';
import { CustomerService } from './customer-service';

export class CustomerController extends BaseController {
  constructor(private readonly customerService: CustomerService) {
    super();
  }

  getCustomer: ControllerHandler = async (req, res) => {
    const { sub: userId, firstName, lastName, email } = req.auth;

    // Fetch customer
    let customer = await this.customerService.getByUserId(userId);

    if (!customer) {
      // create a new customer
      customer = await this.customerService.create({
        email,
        firstName,
        lastName,
        userId,
        addresses: [],
      });
    }

    this.sendResponse(res, { message: 'Customer created', customer });
  };
}
