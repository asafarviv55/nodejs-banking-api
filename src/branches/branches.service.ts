import { Injectable, NotFoundException } from '@nestjs/common';
import { Branch, BranchStatus, BranchService } from './branch.entity';

@Injectable()
export class BranchesService {
  private branches: Branch[] = [
    new Branch({
      id: 1,
      branchCode: 'BR-001',
      branchName: 'Downtown Main Branch',
      address: '100 Financial Plaza',
      city: 'New York',
      state: 'NY',
      zipCode: '10001',
      country: 'USA',
      phone: '+1-212-555-0100',
      email: 'downtown@bank.com',
      managerName: 'Michael Chen',
      openingHours: '09:00',
      closingHours: '17:00',
      services: [
        BranchService.ATM,
        BranchService.DEPOSIT_BOX,
        BranchService.LOAN_SERVICES,
        BranchService.MORTGAGE,
        BranchService.WEALTH_MANAGEMENT,
        BranchService.CURRENCY_EXCHANGE,
        BranchService.BUSINESS_BANKING,
      ],
      latitude: 40.7128,
      longitude: -74.006,
      status: BranchStatus.OPEN,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }),
    new Branch({
      id: 2,
      branchCode: 'BR-002',
      branchName: 'Midtown Express',
      address: '500 Madison Avenue',
      city: 'New York',
      state: 'NY',
      zipCode: '10022',
      country: 'USA',
      phone: '+1-212-555-0200',
      email: 'midtown@bank.com',
      managerName: 'Sarah Johnson',
      openingHours: '08:00',
      closingHours: '18:00',
      services: [
        BranchService.ATM,
        BranchService.LOAN_SERVICES,
        BranchService.BUSINESS_BANKING,
      ],
      latitude: 40.7614,
      longitude: -73.9776,
      status: BranchStatus.OPEN,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }),
    new Branch({
      id: 3,
      branchCode: 'BR-003',
      branchName: 'Brooklyn Heights',
      address: '200 Montague Street',
      city: 'Brooklyn',
      state: 'NY',
      zipCode: '11201',
      country: 'USA',
      phone: '+1-718-555-0300',
      email: 'brooklyn@bank.com',
      managerName: 'David Williams',
      openingHours: '09:00',
      closingHours: '16:00',
      services: [
        BranchService.ATM,
        BranchService.DEPOSIT_BOX,
        BranchService.LOAN_SERVICES,
        BranchService.MORTGAGE,
      ],
      latitude: 40.6945,
      longitude: -73.9922,
      status: BranchStatus.OPEN,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }),
    new Branch({
      id: 4,
      branchCode: 'BR-004',
      branchName: 'Jersey City Hub',
      address: '50 Exchange Place',
      city: 'Jersey City',
      state: 'NJ',
      zipCode: '07302',
      country: 'USA',
      phone: '+1-201-555-0400',
      email: 'jerseycity@bank.com',
      managerName: 'Emily Martinez',
      openingHours: '09:00',
      closingHours: '17:00',
      services: [
        BranchService.ATM,
        BranchService.LOAN_SERVICES,
        BranchService.CURRENCY_EXCHANGE,
      ],
      latitude: 40.7178,
      longitude: -74.0338,
      status: BranchStatus.OPEN,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }),
    new Branch({
      id: 5,
      branchCode: 'BR-005',
      branchName: 'Upper East Side',
      address: '1200 Lexington Avenue',
      city: 'New York',
      state: 'NY',
      zipCode: '10028',
      country: 'USA',
      phone: '+1-212-555-0500',
      email: 'uppereast@bank.com',
      managerName: 'Robert Brown',
      openingHours: '10:00',
      closingHours: '16:00',
      services: [
        BranchService.ATM,
        BranchService.WEALTH_MANAGEMENT,
        BranchService.MORTGAGE,
      ],
      latitude: 40.7769,
      longitude: -73.9582,
      status: BranchStatus.TEMPORARILY_CLOSED,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }),
  ];

  findAll(): Branch[] {
    return this.branches;
  }

  findOne(id: number): Branch {
    const branch = this.branches.find((b) => b.id === id);
    if (!branch) throw new NotFoundException(`Branch ${id} not found`);
    return branch;
  }

  search(city?: string, state?: string, zipCode?: string, service?: BranchService): Branch[] {
    return this.branches.filter((b) => {
      if (city && b.city.toLowerCase() !== city.toLowerCase()) return false;
      if (state && b.state.toLowerCase() !== state.toLowerCase()) return false;
      if (zipCode && b.zipCode !== zipCode) return false;
      if (service && !b.services.includes(service)) return false;
      return true;
    });
  }

  findNearby(latitude: number, longitude: number, radiusKm: number = 10): Branch[] {
    const toRad = (deg: number) => (deg * Math.PI) / 180;

    const calculateDistance = (lat1: number, lon1: number, lat2: number, lon2: number): number => {
      const R = 6371;
      const dLat = toRad(lat2 - lat1);
      const dLon = toRad(lon2 - lon1);
      const a =
        Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
      const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
      return R * c;
    };

    return this.branches
      .filter((b) => {
        const distance = calculateDistance(latitude, longitude, b.latitude, b.longitude);
        return distance <= radiusKm;
      })
      .sort((a, b) => {
        const distA = calculateDistance(latitude, longitude, a.latitude, a.longitude);
        const distB = calculateDistance(latitude, longitude, b.latitude, b.longitude);
        return distA - distB;
      });
  }
}
