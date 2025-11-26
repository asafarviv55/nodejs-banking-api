import { Controller, Get, Param, Query, ParseIntPipe, ParseFloatPipe } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiQuery } from '@nestjs/swagger';
import { BranchesService } from './branches.service';
import { ApiResponse } from '../common/api-response';
import { Branch, BranchService } from './branch.entity';

@ApiTags('branches')
@Controller('branches')
export class BranchesController {
  constructor(private readonly branchesService: BranchesService) {}

  @Get('list')
  @ApiOperation({ summary: 'Get all branches' })
  findAll(): ApiResponse<Branch[]> {
    return ApiResponse.success(this.branchesService.findAll());
  }

  @Get('search')
  @ApiOperation({ summary: 'Search branches by location or service' })
  @ApiQuery({ name: 'city', required: false })
  @ApiQuery({ name: 'state', required: false })
  @ApiQuery({ name: 'zipCode', required: false })
  @ApiQuery({ name: 'service', required: false, enum: BranchService })
  search(
    @Query('city') city?: string,
    @Query('state') state?: string,
    @Query('zipCode') zipCode?: string,
    @Query('service') service?: BranchService,
  ): ApiResponse<Branch[]> {
    return ApiResponse.success(this.branchesService.search(city, state, zipCode, service));
  }

  @Get('nearby')
  @ApiOperation({ summary: 'Find nearby branches' })
  @ApiQuery({ name: 'latitude', required: true })
  @ApiQuery({ name: 'longitude', required: true })
  @ApiQuery({ name: 'radius', required: false })
  findNearby(
    @Query('latitude', ParseFloatPipe) latitude: number,
    @Query('longitude', ParseFloatPipe) longitude: number,
    @Query('radius') radius?: string,
  ): ApiResponse<Branch[]> {
    const radiusKm = radius ? parseFloat(radius) : 10;
    return ApiResponse.success(this.branchesService.findNearby(latitude, longitude, radiusKm));
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get branch by ID' })
  findOne(@Param('id', ParseIntPipe) id: number): ApiResponse<Branch> {
    return ApiResponse.success(this.branchesService.findOne(id));
  }
}
