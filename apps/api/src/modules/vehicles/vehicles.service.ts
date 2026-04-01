import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PaginatedResponse } from '../../common/pagination/paginated-response';
import { Vehicle } from './vehicle.entity';
import { VehicleQueryDto } from './dto/vehicle-query.dto';

@Injectable()
export class VehiclesService {
  constructor(@InjectRepository(Vehicle) private readonly repo: Repository<Vehicle>) {}

  async findAll(query: VehicleQueryDto): Promise<PaginatedResponse<Vehicle>> {
    const { page, limit, name, vehicleClass, manufacturer } = query;
    const qb = this.repo.createQueryBuilder('vehicle');
    if (name) qb.andWhere('vehicle.name ILIKE :name', { name: `%${name}%` });
    if (vehicleClass) qb.andWhere('vehicle.vehicleClass ILIKE :vehicleClass', { vehicleClass: `%${vehicleClass}%` });
    if (manufacturer) qb.andWhere('vehicle.manufacturer ILIKE :manufacturer', { manufacturer: `%${manufacturer}%` });
    qb.skip((page - 1) * limit).take(limit);
    const [data, total] = await qb.getManyAndCount();
    return new PaginatedResponse(data, total, page, limit);
  }

  async findOne(id: number): Promise<Vehicle> {
    const vehicle = await this.repo.findOne({ where: { id } });
    if (!vehicle) throw new NotFoundException(`Vehicle #${id} not found`);
    return vehicle;
  }
}
