import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateClientDto } from './dto/create-client.dto';
import { UpdateClientDto } from './dto/update-client.dto';
import { Client } from './entities/client.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Address } from './entities/address.entity';

@Injectable()
export class ClientService {

  constructor(
    @InjectRepository(Client)
    private readonly  clientRepository: Repository<Client>,
    @InjectRepository(Address)
    private readonly  addressRepository: Repository<Address>,
  ){}  


  async create(createClientDto: CreateClientDto) {
    const clientExist = await this.findClient(createClientDto.email)

    if(clientExist){
      throw new ConflictException(`Cliente ya esta creado`);
    }

    return this.clientRepository.save(createClientDto);
  }

  async findClient(email: string){
    return await this.clientRepository.findOne({
      where: [
        {email}
      ]
    })
  }

  async findClientWithEmail(email: string){
    const client = await this.clientRepository.findOne({
      where: [
        {email}
      ]
    })

    if(!client){
      throw new NotFoundException(`Client with email: ${email} not found`);
    }

    return client
  }

  async findAllClients() {
    const clients = await this.clientRepository.find();
        if (clients.length === 0) {
          throw new NotFoundException('No products found');
        }
    return this.clientRepository.find();
  }

  async findOneClient(id: string) {
    const client = await this.clientRepository.findOneBy({id})
    if(!client){
      throw new NotFoundException(`Client with id: ${id} not found`);
    }
    return client;
  }

  async update(id: string, updateClientDto: UpdateClientDto) {

    if(updateClientDto.email){
      const clientExist = await this.findClient(updateClientDto.email);
      if(clientExist && clientExist.id !== id){
        throw new ConflictException(`Client with email ${updateClientDto.email} already exists`);
      }
    }
    const client = await this.clientRepository.preload({//preload busca el id y si lo encuentra crea una nueva entidad 
    id,
    ...updateClientDto,
  });
  if (!client) {
    throw new NotFoundException(`Client with id ${id} not found`);
  }
  return this.clientRepository.save(client);
  }

  async remove(id: string) {
    const deleteClient = await this.findOneClient(id);
    return {
      message: 'Client with id ' + id + ' has been removed',
      client: await this.clientRepository.remove(deleteClient),
    }
  }


  async removeAddress(id: string){
    const address = await this.addressRepository.findOneBy({id});
    if(!address){
      throw new NotFoundException(`Address with id: ${id} not found`);
    }

    return this.addressRepository.remove(address);

  }

}
